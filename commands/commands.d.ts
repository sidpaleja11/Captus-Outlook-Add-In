/**
 * Forwards the current email to captus.agent@gmail.com
 * @param event - The event object from Office.js
 */
declare function forwardToCaptus(event: any): Promise<void>;
/**
 * Tries to open compose window with retry logic
 * @param forwardSubject - The forward subject
 * @param forwardBody - The forward body
 * @param attachments - The attachments
 * @param attempt - Current attempt number
 */
declare function tryOpenComposeWindow(forwardSubject: string, forwardBody: string, attachments: any[], attempt: number): Promise<void>;
/**
 * Gets the body content from the email item
 * @param item - The email item
 * @returns Promise<string> - The body content
 */
declare function getBodyContent(item: any): Promise<string>;
/**
 * Creates the forward body with original email content
 * @param originalSubject - The original email subject
 * @param originalBody - The original email body
 * @returns string - The formatted forward body
 */
declare function createForwardBody(originalSubject: string, originalBody: string): string;
/**
 * Shows a notification to the user
 * @param message - The message to display
 * @param type - The type of notification (success, error, info)
 */
declare function showNotification(message: string, type: "success" | "error" | "info"): void;
//# sourceMappingURL=commands.d.ts.map