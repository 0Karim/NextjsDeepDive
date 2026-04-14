import Link from "next/link";

export default function Home() {
  console.log("Hello from the server!");
  return (
    <main>
      <img src="/logo.png" alt="A server surrounded by magic sparkles." />
      <h1>Welcome to this NextJS Course!</h1>
      <p>🔥 Let&apos;s get started! 🔥</p>
      {/* <p><a href="/about">About Us</a></p>  //// This is a regular link, it will cause a full page reload. We will learn how to do client-side navigation in the next section. */} 
      <Link href="/about">About Us</Link>
    </main>
  );
}
