// AuthenticationReducer.ts
import { 
    SHOW_LOGIN_DIALOG, 
    HIDE_LOGIN_DIALOG, 
    LOGIN_REQUEST, 
    LOGIN_SUCCESS, 
    LOGIN_FAILURE,
    AuthenticationAction // Der Action-Typ aus der Actions-Datei
} from '../actions/authenticationActions';

// 1. Initial State (Der Zustand, wenn die App startet)
export interface AuthenticationState {
    showLoginDialog: boolean;
    loginPending: boolean; // Ist eine Anfrage gerade aktiv?
    user: any | null; // Informationen des eingeloggten Users (Token, Name etc.)
    loginError: string | null;
}

const initialState: AuthenticationState = {
    showLoginDialog: false,
    loginPending: false,
    user: null,
    loginError: null,
};


// 2. und 3. Der Reducer-Switch (Die Bearbeitungsregel)
export default function authenticationReducer(
    state = initialState, 
    action: AuthenticationAction
): AuthenticationState {
    switch (action.type) {
        
        case SHOW_LOGIN_DIALOG:
            return {
                ...state, // Wichtig: Alten State kopieren
                showLoginDialog: true,
                loginError: null,
            };
        case HIDE_LOGIN_DIALOG:
            return {
                ...state,
                showLoginDialog: false,
            };
            
        case LOGIN_REQUEST:
            return {
                ...state,
                loginPending: true, // Login läuft
                loginError: null,
            };

        case LOGIN_SUCCESS:
            return {
                ...state,
                loginPending: false,
                user: action.payload.user, // User-Daten aus der Action übernehmen
                loginError: null,
            };

        case LOGIN_FAILURE:
            return {
                ...state,
                loginPending: false,
                user: null,
                loginError: action.payload.error, // Fehlermeldung speichern
            };

        default:
            return state; // Wichtig: Für alle unbekannten Actions den State unverändert zurückgeben
    }
}