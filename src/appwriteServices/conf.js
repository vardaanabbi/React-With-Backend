import config from "../config/config.js";
import {Client , ID , TablesDB, Storage , Query, TablesDB} from 'appwrite' ; 

export class Service
{
    client = new Client() ;
    databases ;
    bucket ; 

    constructor()
    {
        this.client
            .setEndpoint(config.appwriteEndpoint)
            .setProject(config.appwriteURL);
        this.databases = new TablesDB(this.client)
        this.bucket = new Storage(this.client)
    }

    async createPost({title , slug , content , featuredImage , status , userId}){
        try {
            return await this.databases.createRow({databaseId : config.appwriteDB_ID , tableId : config.appwriteCollection_ID , slug , data : {title , content , featuredImage , status , userId}})
        } catch (error) {
            throw error ; 
        }
    }

    async updatePost(slug , {title , content , featuredImage , status})
    {
        try {
            return await this.databases.updateRow({databaseId : config.appwriteDB_ID , tableId : config.appwriteCollection_ID , slug , data : {title , content , featuredImage , status}})
        } catch (error) {
            throw error
        }
    }

    async deletePost(slug)
    {
        try {
            await this.databases.deleteRow({databaseId : config.appwriteDB_ID , tableId: config.appwriteCollection_ID , slug}) 
            return true ; 
        } catch (error) {
            throw error ;
        }
    }

    async getPost(slug)
    {
        try {
            return await this.databases.getRow({databaseId : config.appwriteDB_ID , tableId : config.appwriteCollection_ID , slug})
        } catch (error) {
            throw error
        }
    }

    async getPosts(queries = [Query.equal("status" , "active")])
    {
        try {
            return await this.databases.listRows({databaseId : config.appwriteDB_ID , tableId : config.appwriteCollection_ID , queries})
        } catch (error) {
            throw error ;  
        }
    }

    // file upload service 

    async uploadFile(file)
    {
    try {
        return await this.bucket.createFile({bucketId: config.appwriteBucket_ID , fileId : new ID() , file})
    } catch (error) {
        throw error 
    }
    }

    async deleteFile(fileID)
    {
        try {
            await this.bucket.deleteFile({bucketId : config.appwriteBucket_ID , fileID})
            return true ; 
        } catch (error) {
            throw error ; 
        }
    }

    getFilePreview(fileID)
    {
        return this.bucket.getFilePreview({bucketId : config.appwriteBucket_ID , fileID})
    }

}

const service = new Service() ; 
export default service ; 