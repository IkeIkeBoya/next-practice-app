"use client"
import { useEffect, useState } from "react";
export default function Home() {
  const countnum: number = 0;

  /**
   * 引数aにプラス１する関数
   * @param a 計算用の数字
   * @returns 数字プラス１
   */
  //アロー関数
  // const aa = (a: number): number => {
  //   return a + 1
  // }

  // //非同期
  // const test = async(a:number):Promise<number> =>{
  //   await aa(1);
  //   return await aa(2)
  // }

  // //即時関数
  // ((a: number): number => {
  //   return a + 1
  // })(3);

  //useState
  // const [aaa, setAaa] = useState<number>(1);

  // //useEffect
  // useEffect(() => { setAaa(aaa + 5) }, [])


  //ToDO
  const [addTuika, setAddTuika] = useState<number>(0);
  const [addText, setAddText] = useState<string>("");

  const checktext = (setAddText);//kokokara


  return (
    <>
      <div className="flex flex-col items-start">
        <button onClick={() => {
          setAddTuika(addTuika + 1);
          setAddText(addText);
        }}>追加</button>
        <input type="text" value={addText} onChange={(e) => checktext(e.target.value)} className="border border-black" />
        <div>{addText}</div>

      </div>
    </>

  );
}
