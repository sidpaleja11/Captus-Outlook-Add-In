interface Settings {
    forwardMode: 'compose' | 'auto';
    recipientEmail: string;
    includeHeader: boolean;
}
/**
 * Loads settings from localStorage
 */
declare function loadSettings(): void;
/**
 * Gets stored settings or returns defaults
 */
declare function getStoredSettings(): Settings;
/**
 * Saves settings to localStorage
 */
declare function saveSettings(): void;
/**
 * Tests the forward functionality
 */
declare function testForward(): void;
/**
 * Shows status message to user
 */
declare function showStatus(message: string, type: 'success' | 'error' | 'info'): void;
//# sourceMappingURL=taskpane.d.ts.map