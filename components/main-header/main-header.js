import Link from "next/link";
import Image from "next/image";
import logoImg from '@/assets/logo.png';
import styles from './main-header.module.css';
import MainHeaderBackground from "./main-header-background";
import classes from './main-header.module.css';
import NavLink from "./nav-link";

export default function MainHeader() {

  return (
    <>
    <MainHeaderBackground/>
    <header className={styles.header}>
      <Link className={styles.logo} href="/">
      <Image width={100} height={100} priority src={logoImg.src} alt="A plate with food on it"/>
      NextLevel Food
      </Link> 
      <nav className={styles.nav}>
        <ul>
          <li>
            <NavLink href="/meals">Meals</NavLink>
          </li>
          <li>
            <NavLink href="/community">Foodies Community</NavLink>
          </li>
        </ul>
      </nav>
    </header>
    </>
  );
}   