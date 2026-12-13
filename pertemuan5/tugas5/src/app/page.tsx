import Link from "next/link";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getTasks(q?: string) {
  return prisma.task.findMany({
    where: q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { course: { contains: q, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { dueDate: "asc" },
  });
}

async function createTask(formData: FormData) {
  "use server";

  const title = String(formData.get("title") ?? "").trim();
  const course = String(formData.get("course") ?? "").trim() || "Umum";
  const dueDate = String(formData.get("dueDate") ?? "");

  if (!title || !dueDate) return;

  await prisma.task.create({
    data: { title, course, dueDate: new Date(dueDate) },
  });
  revalidatePath("/");
}

async function updateTask(formData: FormData) {
  "use server";

  const id = Number(formData.get("id"));
  const title = String(formData.get("title") ?? "").trim();
  const course = String(formData.get("course") ?? "").trim() || "Umum";
  const dueDate = String(formData.get("dueDate") ?? "");

  if (!id || !title || !dueDate) return;

  await prisma.task.update({
    where: { id },
    data: { title, course, dueDate: new Date(dueDate) },
  });
  revalidatePath("/");
}

async function toggleTask(formData: FormData) {
  "use server";

  const id = Number(formData.get("id"));
  if (!id) return;

  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) return;

  await prisma.task.update({
    where: { id },
    data: { done: !task.done },
  });
  revalidatePath("/");
}

async function deleteTask(formData: FormData) {
  "use server";

  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.task.delete({ where: { id } });
  revalidatePath("/");
}

function toInputDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const tasks = await getTasks(q);
  const today = toInputDate(new Date());

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#fff7fa,_#fdf2f8_45%,_#f5f3ff)] px-4 py-8 text-slate-700 sm:px-6">
      <div className="mx-auto max-w-2xl space-y-5">
        <header className="rounded-[2rem] border border-pink-100 bg-white/80 px-6 py-5 shadow-[0_12px_35px_rgba(244,114,182,0.14)] backdrop-blur">
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.25em] text-pink-400">
            My Study Notes
          </p>
          <h1 className="text-2xl font-black text-violet-700 sm:text-3xl">
            🎀 Daftar Tugas Mahasiswa
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Tetap semangat dan selesaikan satu per satu! ♡
          </p>
        </header>

        {/* FORMULIR CREATE */}
        <form
          action={createTask}
          className="space-y-3 rounded-[1.75rem] border-2 border-pink-100 bg-white p-5 shadow-[0_10px_30px_rgba(251,182,206,0.18)]"
        >
          <h2 className="flex items-center gap-2 font-bold text-violet-700">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-100 text-lg">
              ＋
            </span>
            Tambah Tugas Baru
          </h2>
          <input
            name="title"
            placeholder="✏️ Judul tugas..."
            required
            className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 text-sm outline-none transition placeholder:text-pink-300 focus:border-pink-300 focus:bg-white focus:ring-4 focus:ring-pink-100"
          />
          <input
            name="course"
            placeholder="📚 Mata kuliah (kosongkan = Umum)"
            className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 text-sm outline-none transition placeholder:text-pink-300 focus:border-pink-300 focus:bg-white focus:ring-4 focus:ring-pink-100"
          />
          <input
            type="date"
            name="dueDate"
            defaultValue={today}
            required
            className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 text-sm text-slate-500 outline-none transition focus:border-pink-300 focus:bg-white focus:ring-4 focus:ring-pink-100"
          />
          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-pink-400 to-violet-400 px-4 py-3 text-sm font-bold text-white shadow-md shadow-pink-200 transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
          >
            💾 Simpan Tugas
          </button>
        </form>

        {/* FORMULIR PENCARIAN (GET -> ?q=kata) */}
        <form
          method="get"
          className="flex flex-col gap-2 rounded-2xl border border-violet-100 bg-white/70 p-3 sm:flex-row"
        >
          <input
            name="q"
            defaultValue={q ?? ""}
            placeholder="🔍 Cari judul atau mata kuliah..."
            className="min-w-0 flex-1 rounded-xl border border-violet-100 px-4 py-2.5 text-sm outline-none transition placeholder:text-violet-300 focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
          />
          <button
            type="submit"
            className="rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-violet-600"
          >
            Cari
          </button>
          {q ? (
            <Link
              href="/"
              className="rounded-xl px-3 py-2.5 text-center text-sm font-semibold text-pink-500 underline decoration-dotted underline-offset-4"
            >
              Reset
            </Link>
          ) : null}
        </form>

        {/* DAFTAR READ, UPDATE, DELETE */}
        <section className="space-y-3">
          <h2 className="px-1 text-sm font-bold text-violet-700">
            🌸 Daftar Tugas ({tasks.length})
            {q ? ` — hasil pencarian "${q}"` : ""}
          </h2>

          {tasks.length === 0 ? (
            <div className="rounded-[1.75rem] border-2 border-dashed border-pink-200 bg-white/70 py-10 text-center">
              <p className="text-4xl">🧸</p>
              <p className="mt-2 text-sm text-slate-500">
                {q
                  ? "Tidak ada tugas yang cocok."
                  : "Belum ada tugas di database."}
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`space-y-3 rounded-[1.75rem] border-2 p-5 shadow-[0_8px_24px_rgba(167,139,250,0.10)] transition hover:-translate-y-1 ${
                  task.done
                    ? "border-green-100 bg-green-50/70"
                    : "border-pink-100 bg-white"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      task.done
                        ? "bg-green-100 text-green-600"
                        : "bg-pink-100 text-pink-600"
                    }`}
                  >
                    {task.done ? "✅ Selesai" : "⏳ Belum selesai"}
                  </span>
                  <span className="rounded-full bg-violet-50 px-3 py-1 text-xs text-violet-500">
                    📚 {task.course} · tenggat {toInputDate(task.dueDate)}
                  </span>
                </div>

                {/* FORMULIR UPDATE */}
                <form action={updateTask} className="space-y-2">
                  <input type="hidden" name="id" value={task.id} />
                  <input
                    name="title"
                    defaultValue={task.title}
                    required
                    className={`w-full border-b-2 px-1 pb-2 text-sm font-bold outline-none transition focus:border-pink-300 ${
                      task.done
                        ? "border-green-100 bg-transparent text-slate-500"
                        : "border-pink-100 bg-transparent text-violet-700"
                    }`}
                  />
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      name="course"
                      defaultValue={task.course}
                      className="min-w-0 flex-1 rounded-xl border border-pink-100 px-3 py-2 text-xs outline-none focus:border-pink-300 focus:ring-4 focus:ring-pink-50"
                    />
                    <input
                      type="date"
                      name="dueDate"
                      defaultValue={toInputDate(task.dueDate)}
                      required
                      className="rounded-xl border border-pink-100 px-3 py-2 text-xs text-slate-500 outline-none focus:border-pink-300 focus:ring-4 focus:ring-pink-50"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-violet-100 px-4 py-2 text-xs font-bold text-violet-600 transition hover:bg-violet-200"
                  >
                    ✨ Simpan Perubahan
                  </button>
                </form>

                <div className="flex flex-wrap gap-2 border-t border-pink-50 pt-3">
                  {/* TOGGLE STATUS */}
                  <form action={toggleTask}>
                    <input type="hidden" name="id" value={task.id} />
                    <button
                      type="submit"
                      className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-600 transition hover:bg-green-100"
                    >
                      {task.done ? "↩️ Belum Selesai" : "✅ Tandai Selesai"}
                    </button>
                  </form>

                  {/* FORMULIR DELETE */}
                  <form action={deleteTask}>
                    <input type="hidden" name="id" value={task.id} />
                    <button
                      type="submit"
                      className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-red-500 transition hover:bg-red-100"
                    >
                      🗑️ Hapus
                    </button>
                  </form>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </main>
  );
}
