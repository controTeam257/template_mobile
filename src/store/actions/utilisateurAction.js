/**
 * les actions pour les utilisateurs
 * derick
 */

import { SETUTILISATEUR,UNSETUTILISATEUR } from "../reducers/utilisateurReducer";

export const setUtilisateurAction= (user) =>{
    return{
        type:SETUTILISATEUR,
        payload:user
    }
}

export const unsetUtilisateurAction =() =>{
    return{
        type:UNSETUTILISATEUR
    }
}