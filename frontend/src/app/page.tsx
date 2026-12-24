'use client';

import { useEffect, useState } from 'react';
import { useRouter } from "next/navigation";
import { checkSession } from './common';
import Image from 'next/image';
import styles from './main.module.css';
import Header from '@/components/header';

export default function Home() {
  const [checkingSession, setCheckingSession] = useState(true);
  const [images, setImages] = useState([]);

  const router = useRouter();

  // The Cat APIから画像を取得する関数
  const handleGame = async() => {
    const response = await fetch('https://api.thecatapi.com/v1/images/search?limit=10', {
      method: 'GET',
      headers: {
        "Content-Type": "application/json",
        'x-api-key': `${process.env.MY_CAT_API_KEY}`,
      }
    });

    const result = await response.json();
    console.log('cat:', result);
    setImages(result);
  };

  useEffect(() => {
    const check = async () => {
        const loggedIn = await checkSession();

        // ログアウト状態でアクセスされたらログイン画面へ
        if (!loggedIn) {
            router.replace("/login");
            return;
        }

        setCheckingSession(false);
    };

    check();
  }, [router]);

  // SESSION確認中はTOPを表示しない
  if (checkingSession) {
      return null;
  }

  return (
    <>
    <Header title={'Home'} isLogin={true}></Header>
    <main>
      <div>
        <div>機能一覧</div>
        <div className={styles.content}>
          <div>● ログイン・ログアウト機能</div>
          <div>（Dockerの構築を覚えたくて一番最初に作成した機能です。）</div>
        </div>
        <div className={styles.content}>
          <div>● cat apiから猫の画像を取得する</div>
          <div>（APIについて理解したいと思い作成しました。これからゲームにしようと思っています。）</div>
          <div>
            <button onClick={handleGame}>猫画像</button>
          </div>
          <div>
            {images.map((image, key) => (
              <Image key={key} src={image['url']} alt='neko' width={100} height={100} />
            ))}
          </div>
        </div>
        <div className={styles.content}>
          <div>● Excelファイルのデータを使用してデータアップロード用SQLファイルを作成する</div>
          <div>（在籍中のプロジェクトでPHPのみで作成しようと思った機能をNext.js+PHPで作成しました。メンバーのテストデータをまとめてInsertするためのSQLファイルを自動で作ろうと考えました。）</div>
          <div className={styles.contentLink}><a href='/createSql'>SQLファイル自動生成機能</a></div>
        </div>
        <div>開発環境</div>
        <div className={styles.content}>
          <div>開発基盤：Docker</div>
          <div>サーバ：apache</div>
          <div>DB：mysql</div>
          <div>バックエンド：php8.4</div>
          <div>フロントエンド：next.js + react hook form</div>
        </div>
        <div>心がけたこと・苦労したこと</div>
        <div className={styles.content}>
          <div>このサイトを作るにあたり、なるべくコンポーネント化を心がけました。</div>
          <div>できるだけ共通化し、次の開発や修正の手間をなくして効率化できるように心がけました。</div>
          <div>作成に当たって大変だったのはフロントエンドとバックエンドのデータの受け渡しです。</div>
          <div>私は今までAPIを自分で作成する機会がなかったため、APIというものはどんなものなのか把握したり、ネットワーク系のエラーが出た時の対応が一番難しく、また勉強になりました。</div>
        </div>
        <div>今後について</div>
        <div className={styles.content}>
          <div>今後作りたいのは</div>
          <ul>
            <li>取得した猫画像を使ったゲーム作成</li>
            <li>編み物マッチングアプリの作成（編みたい人と編んでもらいたい人の交流アプリ）</li>
          </ul>
          <div>です。</div>
          <div>今回の作成にあたって、私はネットワーク・サーバー系の知識が不足していると感じました。</div>
          <div>ネットワーク通信系の知識やDockerについて今後もっと学んでいこうと思っております。</div>
          <div>いろいろなことに興味が持てるのが私の強みだと思っておりますので、今後も積極的に新しいことを学んでいきたいと思っております。</div>
        </div>
      </div>
    </main>
    </>
  );
}
