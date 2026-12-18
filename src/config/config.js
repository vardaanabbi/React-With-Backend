const config = {
    appwriteURL : String(import.meta.env.VITE_APPWRITE_PROJECT_ID) , 
    appwriteEndpoint : String(import.meta.env.VITE_APPWRITE_URL) , 
    appwriteDB_ID : String(import.meta.env.VITE_APPWRITE_DB_ID) , 
    appwriteBucket_ID : String(import.meta.env.VITE_APPWRITE_BUCKET_ID) , 
    appwriteCollection_ID : String(import.meta.env.VITE_APPWRITE_COLLECTION_ID)
}

export default config  ;