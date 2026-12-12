type Environment = {
  NEXT_PUBLIC_SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
};

export async function GET() {
  const env = (globalThis as typeof globalThis & {
    process?: { env?: Environment };
  }).process?.env;
  const supabaseUrl = env?.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = env?.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return Response.json(
      { error: "Missing Supabase environment configuration" },
      { status: 500 }
    );
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/profiles?select=*`, {
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    return Response.json(data, { status: response.status });
  }

  return Response.json(data);
}