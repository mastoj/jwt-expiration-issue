import * as jose from "jose";
import { cookies } from "next/headers";

export default async function Home() {
  const cookieJar = await cookies();
  const jwtCookie = cookieJar.get("jwt");
  const jwtJson = jwtCookie ? jose.decodeJwt(jwtCookie.value) : null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h2 className="mb-4 text-2xl font-semibold">JWT Cookie Value</h2>
        <pre>{jwtCookie?.value ?? "No JWT cookie found"}</pre>
        <h2 className="mt-16 mb-4 text-2xl font-semibold">
          Decoded JWT Payload
        </h2>
        <pre>
          {jwtJson ? JSON.stringify(jwtJson, null, 2) : "No JWT cookie found"}
        </pre>
        Cookie exp:{" "}
        {jwtJson?.exp ? new Date(jwtJson.exp * 1000).toISOString() : "N/A"}
      </main>
    </div>
  );
}
