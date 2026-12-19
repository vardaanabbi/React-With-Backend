import config from "../config/config.js"
import { Client, Account, ID } from "appwrite";



export class AuthService{
    client  = new Client() ; 
    account ;
    id = new ID() ;
    
    constructor()
    {
        this.client
        .setEndpoint(config.appwriteEndpoint)
        .setProject(config.appwriteURL) ; 
        this.account = new Account(this.client)
    }
    
    async createAcct({email , password , name})
    {
        try {
            const userAcct = await this.account.create({id , email , password , name}) ;
            if(userAcct)
            {
                // call login method 
                return this.login({email , password}) ; 
            }

            else{
                return userAcct ; 
            }
            
        } catch (error) {
            throw error ;
        }
 
    }

    async login({email , password})
    {
        try {
            return await this.account.createEmailPasswordSession({email , password}) ; 
        } catch (error) {
            throw error ;
        }
    }

    async getCurrentUser()
    {
        try {
            return await this.account.get() ; 
        } catch (error) {
            throw error ; 
        }
    }

    async logout()
    {
        try {
            await this.account.deleteSessions() ; 
        } catch (error) {
            throw error ; 
        }
    }

} ;
const authservice = new AuthService()

export default authservice ; // exporting  an oject which will contain all the methods and properties of class rather  than exporting the class as a whole . 