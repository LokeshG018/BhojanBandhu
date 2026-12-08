import { useEffect, useState } from "react";
import { FiPlusCircle, FiTrash2 } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { vendorService } from "../../services/vendorService";
import { mealService } from "../../services/mealService";

export default function MealManagement() {
  const [provider, setProvider] = useState(null);
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Thali");
  const [mealType, setMealType] = useState("LUNCH");
  const [dietaryType, setDietaryType] = useState("VEG");
  const [price, setPrice] = useState("");
  const [calories, setCalories] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const provRes = await vendorService.getMyProvider();
        if (!active) return;
        setProvider(provRes.data);
        const mealsRes = await mealService.getProviderMeals(provRes.data.id);
        if (!active) return;
        setMeals(Array.isArray(mealsRes.data) ? mealsRes.data : []);
      } catch (err) {
        if (active && err?.status !== 404) {
          toast.error(err?.message || "Failed to load meals");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const refreshMeals = async (providerId) => {
    const res = await mealService.getProviderMeals(providerId);
    setMeals(Array.isArray(res.data) ? res.data : []);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!provider?.id) return;
    try {
      setSaving(true);
      await vendorService.createMeal(provider.id, {
        name,
        description,
        category,
        mealType,
        dietaryType,
        price: Number(price),
        calories: calories ? Number(calories) : undefined,
        isAvailable: true,
      });
      toast.success("Meal added");
      setName("");
      setDescription("");
      setPrice("");
      setCalories("");
      await refreshMeals(provider.id);
    } catch (err) {
      toast.error(err?.message || "Failed to add meal");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-stone-900">Meal Management</h1>
        <p className="mt-1 text-stone-500">
          {provider ? `Manage daily menu items for ${provider.kitchenName}` : "Register your kitchen in Dashboard first."}
        </p>
      </div>

      {provider && (
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <form onSubmit={handleCreate} className="rounded-3xl border border-stone-200 bg-white p-6 space-y-4 h-fit">
            <h2 className="text-xl font-extrabold text-stone-950 flex items-center gap-2">
              <FiPlusCircle className="text-orange-600" /> Add Meal
            </h2>
            <input
              type="text"
              placeholder="Meal Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              required
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Category *"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                required
              />
              <select
                value={mealType}
                onChange={(e) => setMealType(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="LUNCH">Lunch</option>
                <option value="DINNER">Dinner</option>
                <option value="BOTH">Both</option>
              </select>
              <select
                value={dietaryType}
                onChange={(e) => setDietaryType(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="VEG">Veg</option>
                <option value="JAIN">Jain</option>
                <option value="VEGAN">Vegan</option>
                <option value="NON_VEG">Non-Veg</option>
              </select>
              <input
                type="number"
                min="1"
                step="0.01"
                placeholder="Price (₹) *"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                required
              />
            </div>
            <input
              type="number"
              min="50"
              placeholder="Calories (optional)"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-full bg-orange-600 py-2.5 font-bold text-white hover:bg-orange-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Meal"}
            </button>
          </form>

          <div className="space-y-3">
            {meals.map((meal) => (
              <div key={meal.id} className="rounded-2xl border border-stone-200 bg-white p-4 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-stone-900">{meal.name}</h3>
                  <p className="text-xs text-stone-500">{meal.category} • {meal.mealType} • {meal.dietaryType}</p>
                  <strong className="text-sm text-orange-700">₹{meal.price}</strong>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={async () => {
                      await vendorService.updateMealAvailability(provider.id, meal.id, !meal.isAvailable);
                      await refreshMeals(provider.id);
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      meal.isAvailable ? "bg-green-100 text-green-700" : "bg-stone-200 text-stone-600"
                    }`}
                  >
                    {meal.isAvailable ? "Available" : "Unavailable"}
                  </button>
                  <button
                    onClick={async () => {
                      if (!window.confirm("Delete this meal?")) return;
                      await vendorService.deleteMeal(provider.id, meal.id);
                      await refreshMeals(provider.id);
                    }}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
