/*import Image from "next/image";*/
'use client';//
import { useState } from 'react';
import styles from "./page.module.css";

export default function Home() {
  //logic part can be added here 
  //---------- ข้อมูลภายในหน้าเว็บ (to-do list ที่จะนำไปแสดง)
    const initialTasks = [
      { id: 1, text: "Sleep", completed: false },
      { id: 2, text: "Join React class", completed: false },
      { id: 3, text: "Do react homework", completed: false },
    ];
    
    //ใช้ useState เพื่อสร้าง State สำหรับเก็บ list
    const [tasks, setTasks] = useState(initialTasks);
    //สร้างฟังก์ชันสำหรับจัดการเมื่อมีการคลิก checkbox
    const handleToggleTask = (id) => {
      //สร้าง array ใหม่โดยการวนลูปอันเก่า
      const updatedTasks = tasks.map(task => {
        //ถ้าเจอ task ที่มี id ตรงกับที่คลิก
        if (task.id === id) {
          //ให่คืนค่า task ตัวเดิม แต่สลับค่า completed(จาก T->F , F->T)
          return{ ...task, completed: !task.completed };
        }
        //ถ้าไม่ใช่ task ที่คลืก ก็คืนค่าตัวเดิมไปได้เลย
        return task;
      });
    //update State ด้วย array ใหม่
    setTasks(updatedTasks);
};
    return (
      // --- UI Part ---
      <main className = {styles.main}>
        <div className={styles.todoAppContainer}>
          <h1>Todo List App</h1>

          <div className={styles.inputSection}>
            <input type="text" placeholder= "Enter a new task.."/>
            <button>Add</button>
          </div>

          <ul className={styles.taskList}>
          {tasks.map((task) => (
            <li key={task.id} className={styles.taskItem}>
              <input
                type='checkbox'
                checked={task.completed}
                onChange={() => handleToggleTask(task.id)} // <-- 5. เรียกใช้ฟังก์ชันเมื่อคลิก
              />
              {/* 6. เพิ่มเงื่อนไขเพื่อใส่ class สำหรับขีดฆ่า */}
              <span className={task.completed ? styles.completedTask : ''}>
                {task.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
    /*<div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <ol>
          <li>
            Get started by editing <code>src/app/page.js</code>.
          </li>
          <li>Save and see your changes instantly.</li>
        </ol>

        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className={styles.logo}
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>
          <a
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondary}
          >
            Read our docs
          </a>
        </div>
      </main>
      {/*------------ ส่วน fotter ลบออกทั้งหมด ไม่ใข้ --------*/
      /*<footer className={styles.footer}>
        <a
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>*/
    //</div>
  //);
//}
