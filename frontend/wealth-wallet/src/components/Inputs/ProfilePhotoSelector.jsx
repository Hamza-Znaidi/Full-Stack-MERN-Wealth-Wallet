import React,{useRef,useState, useEffect} from "react";
import{LuUser,LuUpload,LuTrash}from "react-icons/lu";

const ProfilePhotoSelector = ({image,setImage}) => {
    const inputRef = useRef(null);
    const [previewUrl,setPreviewUrl]=useState(null);
    const handleImageChange=(e)=>{
        const file = e.target.files[0];
        if(file){
            // revoke previous preview if any
            if(previewUrl) URL.revokeObjectURL(previewUrl);
            setImage(file);
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    };
    const handleRemoveImage=()=>{
        if(previewUrl) URL.revokeObjectURL(previewUrl);
        setImage(null);
        setPreviewUrl(null);
    };
    const onChooseFile =()=>{
        inputRef.current.click();
    };

    useEffect(()=>{
        return () => {
            if(previewUrl) URL.revokeObjectURL(previewUrl);
        };
    },[previewUrl]);

    return (
        <div className="flex justify-center mb-6">
            <input type="file"  accept="image/*" ref={inputRef}
            onChange={handleImageChange} className="hidden"/>
            {previewUrl ? (
                <div className="relative">
                    <img src={previewUrl} alt="profile photo" className="w-20 h-20 rounded-full object-cover" />
                    <button
                    type="button"
                    aria-label="Remove photo"
                    className="w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded-full absolute bottom-1 right-1"
                    onClick={handleRemoveImage}
                    >
                        <LuTrash/>
                    </button>
                    <button
                      type="button"
                      aria-label="Change photo"
                      className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full absolute bottom-1 left-1"
                      onClick={onChooseFile}
                    >
                      <LuUpload />
                    </button>
                </div>
            ):(
                <div className="w-20 h-20 flex items-center justify-center bg-purple-100 rounded-full relative">
                    <LuUser  className="text-4xl text-primary"/>
                    <button
                    type="button"
                    aria-label="Add photo"
                    className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full absolute bottom-1 right-1"
                    onClick={onChooseFile}
                    >
                        <LuUpload />
                    </button>
                </div>
            )}
                </div>

        
    );
}
export default ProfilePhotoSelector;