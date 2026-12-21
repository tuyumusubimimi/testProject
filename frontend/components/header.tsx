import { useRouter } from "next/navigation";

/**
 * ヘッダー
 * @param 
 * @returns 
 */
export default function Header({title, isLogin}: {title:string, isLogin:boolean}){
    const router = useRouter();

    // ログアウト処理
    const handleLogout = async() => {
        // logoutAPIへデータを送信
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/logout.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        });

        // APIから結果を受信
        const result = await response.json();

        console.log("logout:", result);

        // ログアウト処理が完了したらログイン画面へ遷移
        if (!result.loggedIn) {
            router.push("/login");
        }
    };

    return(
        <header>
            <h1>{title}</h1>
            {isLogin ? <div><button onClick={handleLogout}>ログアウト</button></div> : <div></div>}
        </header>
    );
}
