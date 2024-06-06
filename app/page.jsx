import Image from "next/image";
import Link from "next/link";
import Button from "./components/ui/Button";
import Skills from "./(pages)/Skills/page";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <title>Favourite</title>
        <meta
          name="description"
          content="Favour Isioma Dumkwu's personal website"
        />
      </Head>
      <div className="flex flex-col md:flex-row min-h-screen hero pt-20 md:pt-40 pb-20 md:pb-40">
        <div className="flex-1 bg-gray-400 flex flex-col items-center justify-center mt-10 md:mt-0 rounded-full bg-radial-gradient transition duration-500 ease-in-out transform hover:scale-105">
          <Image
            src="/me2.jpg"
            alt="Sample image"
            width={500}
            height={500}
            className="rounded-full"
          />
          <p className="mt-4 text-warm text-center text-sm md:text-base lg:text-lg"></p>
        </div>
        <div className="flex-1 bg-gray-200 flex items-center justify-center">
          <div className="flex-1 flex flex-col pl-4 md:pl-10 mt-10 md:mt-60">
            <h1 className="text-warm text-3xl md:text-5xl tracking-wide bg-warmDark rounded-md md:mr-20 pb-2">
              Favour Isioma Dumkwu
            </h1>
            <p className="text-warm mt-4 items-start tracking-wider text-sm md:text-base lg:text-lg">
              Result-driven Software Engineer
            </p>
            <div className="flex">
              <Button className="text-warm bg-warmDark px-4 md:px-10 py-2 md:py-3 mt-4 rounded-md tracking-wider hover:bg-warmOrange">
                <Link href="/contact">Get In Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      <Skills />
    </>
  );
}
