import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-white font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <span className="bg-white rounded-lg text-white">
                          <Image
                                        className="dark:invert"
                                        src="/leSavoir-Logo.jpg"
                                        alt="Logo Le Savoir"
                                        width={400}
                                        height={400}
                                      />
                        </span>
      </main>
    </div>
  );
}
