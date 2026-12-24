"use client";

import Header from "@/components/header";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

type UpLoadFormData = {
    upload_file: FileList,
}

export default function CreateSql(){
    const [file, setFile] = useState<File | null>(null);
    
    const {
        register,
        formState:{errors},
    } = useForm<UpLoadFormData>();
    
    const updateSubmit = async(e: React.SubmitEvent) => {
        e.preventDefault();
        if(!file){alert('アップロードエラー'); return;}

        const formData = new FormData();
        formData.append('upload_file', file);

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/createSql.php`, {
            method: "POST",
            credentials: "include",
            body: formData,
        });

        // APIから結果を受信
        const blob = await response.blob();
        console.log(blob);
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.href = url;
        a.download = "output.sql";

        document.body.appendChild(a);
        a.click();

        a.remove();
        window.URL.revokeObjectURL(url);
    };

    return(
        <>
            <Header title={'SQLファイル自動生成機能'} isLogin={true}></Header>
            <main>
                <div className='returnLink'>
                    <a href="/">Homeへ戻る</a>
                </div>
                <div>
                    <form onSubmit={updateSubmit}>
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
                                    return regExp.test(file[0].name) ? true : 'excelファイル(.xlsx)を選択してください。';
                                }
                            },
                        })}
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        />
                        {errors.upload_file && <div className='error'>{errors.upload_file.message}</div>}
                        <div><button type='submit'>Excelファイルアップロード</button></div>
                    </form>
                </div>
                <div>
                    <div>Excelファイルについての注意点</div>
                    <ul>
                        <li>Excelファイルのデータを使ってテーブルにInsertするSQLファイルを作成する機能です。</li>
                        <li>テーブルごとにシートを作成し、シート名はテーブル名にしてください。</li>
                        <li>シートの一番上の行にはカラム名を指定してください。</li>
                        <li>行：レコード、列：カラムの形でデータを作成してください。</li>
                        <li>現時点ではすべて文字列として扱っています（今後データタイプに対応予定）</li>
                    </ul>
                </div>
            </main>
        </>
    );
}