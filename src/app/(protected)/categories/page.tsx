import { CreateCategoryForm } from "./create-category-form";
import { DeleteCategoryButton } from "@/components/categories/delete-category-button";
import { RenameCategoryForm } from "@/components/categories/rename-category-form";
import { getServerAuthSession } from "@/lib/auth";
import { fetchCategoriesWithUsage } from "@/lib/finance";

import { deleteCategory, renameCategory } from "./actions";

async function renameCategoryAction(categoryId: string, formData: FormData) {
  "use server";

  await renameCategory(categoryId, formData);
}

async function deleteCategoryAction(categoryId: string) {
  "use server";

  await deleteCategory(categoryId);
}

export default async function CategoriesPage() {
  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    return null;
  }

  const categories = await fetchCategoriesWithUsage(session.user.id);
  const defaultCategories = categories.filter((category) => category.isDefault);
  const userCategories = categories.filter((category) => !category.isDefault);

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500/80">
          Organize
        </p>
        <h1 className="text-4xl font-semibold text-slate-900">Categories</h1>
        <p className="text-sm text-slate-500">
          Mix curated essentials with your own labels to keep budgets tidy.
        </p>
      </div>
      <div className="rounded-3xl border border-white/60 bg-white/90 p-8 shadow-[0_30px_100px_-60px_rgba(236,72,153,0.35)]">
        <h2 className="text-lg font-semibold text-slate-900">Add new category</h2>
        <p className="mt-1 text-sm text-slate-600">
          Custom categories are tied to your account and can be renamed or
          deleted at any time.
        </p>
        <div className="mt-5">
          <CreateCategoryForm />
        </div>
      </div>
      <div className="rounded-3xl border border-white/60 bg-white/90 p-8 shadow-[0_30px_90px_-60px_rgba(79,70,229,0.35)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-slate-900">Your categories</h2>
          <p className="text-xs uppercase tracking-wide text-slate-400">
            {userCategories.length} active
          </p>
        </div>
        {userCategories.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-white/80 p-6 text-center text-sm text-slate-500">
            You have not added any custom categories yet.
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {userCategories.map((category) => (
              <li
                key={category.id}
                className="flex flex-col gap-4 rounded-2xl border border-white/70 bg-white/85 p-5 shadow-[0_20px_70px_-60px_rgba(59,130,246,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_25px_80px_-60px_rgba(59,130,246,0.45)] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex-1 space-y-2">
                  <RenameCategoryForm
                    initialName={category.name}
                    onRename={(formData) =>
                      renameCategoryAction(category.id, formData)
                    }
                  />
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    {category.usageCount} transaction
                    {category.usageCount === 1 ? "" : "s"}
                  </p>
                </div>
                <DeleteCategoryButton
                  onDelete={() => deleteCategoryAction(category.id)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="rounded-3xl border border-white/60 bg-white/90 p-8 shadow-[0_30px_90px_-60px_rgba(96,165,250,0.35)]">
        <h2 className="text-lg font-semibold text-slate-900">
          Shared default categories
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          These categories are available to every Smart Budget user and cannot
          be modified.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {defaultCategories.map((category) => (
            <li
              key={category.id}
              className="rounded-2xl border border-dashed border-indigo-200/60 bg-indigo-50/60 px-5 py-4 text-sm font-semibold text-indigo-600 shadow-sm"
            >
              {category.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
