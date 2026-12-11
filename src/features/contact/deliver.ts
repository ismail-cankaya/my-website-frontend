import type { ContactMessage } from "./schema";

// Where a valid message goes. Until Phase 7c nothing is sent: the message is accepted
// and dropped, so the whole form flow can be built and tested now.
// Phase 7c: this function calls the backend (POST /api/v1/contact); nothing else changes.
export async function deliverContactMessage(message: ContactMessage): Promise<void> {
  void message;
}
