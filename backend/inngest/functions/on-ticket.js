import { inngest } from "../client.js";
import Ticket from "../../models/ticket.js";
import { NonRetriableError } from "inngest";
import analyseTicket from "../../utils/ai.js";

export const OnTicketCreated = inngest.createFunction(
  {
    id: "on-ticket-created",
    retries: 2,
  },
  {
    event: "ticket/created",
  },

  async ({ event, step }) => {
    const { ticketId } = event.data;

    // STEP 1: Fetch ticket
    const ticketData = await step.run("fetch-ticket", async () => {
      const ticket = await Ticket.findById(ticketId);
      if (!ticket) {
        throw new NonRetriableError("Ticket not found");
      }
      return ticket;
    });

    // STEP 2: Update status to TODO
    await step.run("update-ticket-status", async () => {
      await Ticket.findByIdAndUpdate(ticketData._id, {
        status: "TODO",
      });
    });

    // STEP 3: AI Analysis
    const aiResponse = await step.run("ai-processing", async () => {
      return await analyseTicket(ticketData.description);
    });

    // STEP 4: Update ticket using AI result
    await step.run("update-ticket-with-ai-data", async () => {
      const validPriorities = ["low", "medium", "high", "critical"];

      await Ticket.findByIdAndUpdate(ticketData._id, {
        priority: validPriorities.includes(aiResponse.priority)
          ? aiResponse.priority
          : "medium",
        helpfulNotes: aiResponse.helpfulNotes,
        relatedSkills: aiResponse.relatedSkills,
        status: "IN_PROGRESS",
      });
    });

    return { success: true };
  }
);
