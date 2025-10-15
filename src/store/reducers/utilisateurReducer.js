/**
 * reducer pour les utilisateur de l application
 */

export const SETUTILISATEUR= "SETUTILISATEUR"
export const  UNSETUTILISATEUR= "UNSETUTILISATEUR"

export default  function userReducer(user =null,action){

    switch (action.type){

        case SETUTILISATEUR :
            return action.payload
        
        case UNSETUTILISATEUR :
            return null

        default:
            return user
    }

}