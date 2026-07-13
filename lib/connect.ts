/* eslint-disable @typescript-eslint/no-explicit-any */
import { LoginResultDO } from "@/types/LoginResultDO";


export async function LoginConnect(credentials : any) : Promise<LoginResultDO> {
    try {
        console.log("Credentials (from LoginConnect) = ",credentials);
        const emailLogin = credentials.emailLogin;
        const codeClient = credentials.codeClient;
        const password = credentials.password;
        const schoolSystemCode = credentials.schoolsystemcode;
        const postData = {username:emailLogin, password:password, codeClient:codeClient, schoolSystemCode:schoolSystemCode};
        const url = process.env.SAGES_API_BASE_URL + "login";
        console.log("URL = ", url)
        const response = await fetch(url, {
            method : 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body : JSON.stringify(postData),
        });
        console.log("Response = ", response);
        if (!response.ok) return {userId : null,userRoles : [], cookieName : ""};
        const result = await response.json();
        console.log("Result = ", result);
        //const userRoles : UserRoleDO[] = result.userRoles;
        return {
            userId : result.user.id,
            userRoles : result.userRoles,
            cookieName : result.cookieName
        }
        // if (userRoles.length===1) {
        //     const roleName = userRoles[0].RoleName;
        //     switch (roleName) {
        //         case 'ADMIN_CLIENT' : redirect("/client");
        //         case 'ADMIN_ECOLE' : redirect("/ecole");
        //         case 'ADMIN_SALLECLASSE' : redirect("/salleclasse");
        //         case 'ADMIN_ENSEIGNANT' : redirect("/enseignant");
        //         case 'ADMIN_PARENT' : redirect("/parent");
        //         case 'ADMIN_ELEVE' : redirect("/eleve");
        //         default : redirect("norole");
        //     }
        // };


    }
    catch(error) {
        console.log("Error = ", error);
        throw new Error("Erreur connexion" + error );
    }
}