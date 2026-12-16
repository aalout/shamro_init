'use client';

import Link from 'next/link';
import Image from 'next/image';

import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
        <div className={styles.footer_con}>
            <Link href="/"><h2 className={styles.logotext}>АНДРЕЙ ШАМРО</h2></Link>

          <div className={styles.footer_n}>
          <Link href="https://vk.com/andreyshamro" target='_blank'><p className={styles.footer_nav}>ВКонтакте</p></Link>
          <Link href="https://max.ru/u/f9LHodD0cOIMviaBgXMRW6wrojQQjQQk3ZlOchSw8GJLya0ApUTWtefmqks" target='_blank'><p className={styles.footer_nav}>MAX для связи</p></Link>
            <Link href="https://t.me/andrey_shamro" target='_blank'><p className={styles.footer_nav}>Telegram для связи</p></Link>
            <Link href="https://max.ru/id231509891349_biz" target='_blank'><p className={styles.footer_nav}>MAX канал для психологов</p></Link>
            <Link href="https://rutube.ru/u/sredasvoim/" target='_blank'><p className={styles.footer_nav}>Rutube</p></Link>
            <Link href="https://www.b17.ru/shamro_andrey/?prt=316752" target='_blank'><p className={styles.footer_nav}>B17</p></Link>
          </div>
        </div>
        <div className={styles.commerce}>
          <p>ИП Шамро Андрей Юрьевич 
          ИНН 231509891349</p>
          <a href="/assets/docs/Политика_конфиденциальности_ИП_Шамро.pdf" target="_blank" rel="noopener noreferrer">
            <p>Политика конфиденциальности</p>
          </a>
          <Link href="/public_offer"><p>Оферта об оказании услуг</p></Link>
          <Link href="/oferta-knigi"><p>Оферта о продаже электронных изданий</p></Link>
        </div>
    </footer>
  );
}