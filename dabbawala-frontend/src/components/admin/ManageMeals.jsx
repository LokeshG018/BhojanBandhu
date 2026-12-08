import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { mealService } from "../../services/mealService";

export default function ManageMeals() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const res = await mealService.getPublicMeals({ size: 50 });
        if (!active) return;
        setMeals(res.data?.content || []);
      } catch (err) {
        if (active) toast.error(err?.message || "Failed to load meals");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-stone-900">Catalog Meals</h1>
        <p className="mt-1 text-stone-500">All active meals published by approved kitchens.</p>
      </div>

      {loading ? (
        <div className="grid min-h-[40vh] place-items-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
        </div>
      ) : meals.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
          No meals published yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-stone-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-6 py-4">Meal</th>
                <th className="px-6 py-4">Kitchen</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Price</th>
              </tr>
            </thead>
            <tbody>
              {meals.map((m) => (
                <tr key={m.id} className="border-t border-stone-200">
                  <td className="px-6 py-4 font-bold text-stone-900">{m.name}</td>
                  <td className="px-6 py-4">{m.kitchenName}</td>
                  <td className="px-6 py-4">{m.category}</td>
                  <td className="px-6 py-4">{m.mealType} • {m.dietaryType}</td>
                  <td className="px-6 py-4 font-bold text-orange-700">₹{m.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
