import { auth, signIn, signOut } from "@/auth";

export default async function Home() {
  const session = await auth();

  return (
    <main style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Next.js + NextAuth Hello World</h1>
      
      {session ? (
        <div>
          <p>Welcome, {session.user?.name}!</p>
          <img 
            src={session.user?.image || ""} 
            alt="User Avatar" 
            style={{ borderRadius: '50%', width: 50 }} 
          />
          <form action={async () => {
            "use server";
            await signOut();
          }}>
            <button type="submit">Sign Out</button>
          </form>
        </div>
      ) : (
        <div>
          <p>You are not signed in.</p>
          <form action={async () => {
            "use server";
            await signIn("google");
          }}>
            <button type="submit">Sign in with Google</button>
          </form>
        </div>
      )}
    </main>
  );
}