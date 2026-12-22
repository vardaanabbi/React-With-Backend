import React , {useCallback} from 'react'
import { useForm, Watch } from 'react-hook-form'
import { useForm } from 'react-hook-form'
import {Button , Input , Select , RTE} from "../index.js"
import authservice from '../../appwriteServices/auth.js'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import service from '../../appwriteServices/conf.js'


function Postform({post}) {
    const {register , handleSubmit , watch , setValue , control , getValues} = useForm(
        {
            defaultValues : {
            title : post?.title || "" , 
            slug : post?.slug ||"" , 
            content : post?.content || "" , 
            status : post?.status || "active" 
            }
        }
    )   // watch if you want to continously wath / monitor a field , set Value to set value of some field , control , this control is passsed in RTE o get control of everything from there , getValues to grasp values of fields of form . 
    const navigate = useNavigate() ;
    const userData = useSelector(state => state.user.userData) 
    
    const submit = async (data) => {
        if(post){
            data.image[0] ? service.uploadFile(data.image[0]) : null
        

        if(file)
        {
            service.deleteFile(post.featuredImage)
        }

        const dbPost = await service.updatePost(post.$id , {...data , featuredImage : file ? file.$id : undefined})  ;

        if(dbPost)
        {
            navigate(`/post/${dbPost.$id}`)
        }
    }

    else
    {
        const file = await service.uploadFile(addTransitionType.image[0])

        if(file)
        {
            const fileID = file.$id
            data.featuredImage = fileID
            const dbPost = await service.createPost({
                ...data , userId : userData.$id
            })

            if(dbPost)
            {
                navigate(`/post/${dbPost.$id}`)
            }
        }
    }

    }

    const slugTransform = useCallback((val) => {
        if(val && typeof(val) === 'string')
        {
            return val
            .trim()
            .toLowerCase()
            .replace(/^[a-zA-Z\d\s]+/g , '-')
            .replace(/\s/g , '-')

            return " " ;
        }
    })

    React.useEffect(() => {
        const subscription = watch((value , {name}) => {
            if(name === 'title')
            {
                setValue('slug' , slugTransform(value.title , {shouldValidate : true}))
            }
        })

        return () => {
            subscription.unsubscribe()
        }
    } , [watch ,slugTransform , setValue])

    return ( <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    );
}

export default Postform