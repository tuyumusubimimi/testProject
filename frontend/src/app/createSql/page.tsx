"use client";

import Header from "@/components/header";
import { match } from "assert";
import { useForm } from "react-hook-form";

type UpLoadFormData = {
  upload_file: FileList,
}

export default function CreateSql(){
    const {
        register,
        handleSubmit, 
        formState:{errors},
    } = useForm<UpLoadFormData>();
    
    const updateSubmit = (data: UpLoadFormData) => {
        // const fileName = data.upload_file[0].name;
        // const regExp = new RegExp('\.xlsx$');
        // const isExcel = regExp.test(fileName);
        // console.log(isExcel);
    };

    return(
        <>
            <Header title={'SQLファイル自動生成機能'} isLogin={true}></Header>
            <main>
                <div className='returnLink'>
                    <a href="/">Homeへ戻る</a>
                </div>
                <div>
                    <form onSubmit={handleSubmit(updateSubmit)}>
                        <input
                        type="file"
                        id='upload_file'
                        className="hidden"
                        accept=".xlsx"
                        {...register('upload_file', {
                            required: {
                                value: true,
                                message:'アップロードするファイルを選択してください。'
                            },
                            validate:{
                                isExcel: (file)=>{
                                    const regExp = new RegExp('\.xlsx$');
                                    return regExp.test(file[0].name) ? true : 'excelファイルを選択してください。';
                                }
                            },
                        })}
                        />
                        {errors.upload_file && <div className='error'>{errors.upload_file.message}</div>}
                        <div><button type='submit'>Excelファイルアップロード</button></div>
                    </form>
                </div>
            </main>
        </>
    );
}