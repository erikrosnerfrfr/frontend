// AuthenticationActions.ts

// Einfache Action: Lokale UI-Änderungen
export const SHOW_LOGIN_DIALOG = 'SHOW_LOGIN_DIALOG';
export const HIDE_LOGIN_DIALOG = 'HIDE_LOGIN_DIALOG';

// Asynchrone Actions: Netzwerk-Kommunikation
export const LOGIN_REQUEST = 'LOGIN_REQUEST';
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'LOGIN_FAILURE';

// Interfaces definieren die Struktur der Actions (wichtig für TypeScript!)
export interface AuthenticationAction {
    type: string;
    // Payload ist optional, z.B. bei SUCCESS: die Userdaten
    payload?: any; 
}