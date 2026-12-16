import Banner from "@/components/Banner";
import Cards from "@/components/Cards";
import Grade from "@/components/Grade";
import Header from "@/components/Header";
import Video from "@/components/Video";
import Psycho from "@/components/Psycho";
import About from "@/components/About";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import ConnectImg from "@/components/ProjectShowcase/images/connect.jpg";
import ConnectMobile from "@/components/ProjectShowcase/images/mobile.png";

export default function Home() {
  return (
    <div>
      <Banner/>
      <About/>
      <Video/>
      <Cards/>
      <ProjectShowcase
        title="Проекты"
        cards={[
          {
            href: "/at-the-turn-of-the-century",
            text: "Проект «НА РУБЕЖЕ 2027». Годовой цикл о переменах в себе, отношениях и профессиональной жизни",
            image: ConnectImg,
            mobileImage: ConnectMobile,
          },
        ]}
      />
      <ProjectShowcase
        title="Книги и методические пособия"
        compact
        ageRestricted
        cards={[
          {
            href: "/books/leading-online-groups",
            text: "Представляю Вам свою первую книгу «Ведение онлайн-групп. Методические рекомендации для ведущего». Книга представлена в электронном виде в формате PDF.",
          },
        ]}
      />
      <Psycho />
      <Grade/>
    </div>
  );
}
