import { useContext, useState } from "react";
import EmployeeContext from "../context/EmployeeContext";
import { Country, State } from "country-state-city";

export default function EmployeeForm({ initialData, onClose }) {
  const { addEmployee, updateEmployee } = useContext(EmployeeContext);
  const [form, setForm] = useState(() => ({
    name: initialData?.name || "",
    gender: initialData?.gender || "",
    dob: initialData?.dob || "",
    country: initialData?.country || "IN",
    state: initialData?.state || "",
    image: initialData?.image || "",
    active: initialData?.active ?? true,
  }));

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.gender || !form.dob || !form.state) {
      alert("Please fill all required fields (*).");
      return;
    }

    if (initialData) {
      updateEmployee(initialData.id, form);
    } else {
      addEmployee({ ...form, id: Date.now() });
    }

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label className="block text-sm font-medium">
        Full Name <span className="text-red-500">*</span>
      </label>
      <input
        className="w-full border p-2 rounded"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <label className="block text-sm font-medium">
        Gender <span className="text-red-500">*</span>
      </label>
      <select
        className="w-full border p-2 rounded"
        value={form.gender}
        onChange={(e) => setForm({ ...form, gender: e.target.value })}
      >
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <label className="block text-sm font-medium">
        Date of Birth <span className="text-red-500">*</span>
      </label>
      <input
        type="date"
        className="w-full border p-2 rounded"
        value={form.dob}
        onChange={(e) => setForm({ ...form, dob: e.target.value })}
      />

      <label className="block text-sm font-medium">
        Country
      </label>
      <select
        className="w-full border p-2 rounded"
        value={form.country}
        onChange={(e) =>
          setForm({ ...form, country: e.target.value, state: "" })
        }
      >
        {Country.getAllCountries().map((c) => (
          <option key={c.isoCode} value={c.isoCode}>
            {c.name}
          </option>
        ))}
      </select>

      <label className="block text-sm font-medium">
        State <span className="text-red-500">*</span>
      </label>
      <select
        className="w-full border p-2 rounded"
        value={form.state}
        onChange={(e) => setForm({ ...form, state: e.target.value })}
      >
        <option value="">Select State</option>
        {State.getStatesOfCountry(form.country).map((s) => (
          <option key={s.isoCode} value={s.name}>
            {s.name}
          </option>
        ))}
      </select>

      <div className="space-y-2">
        <label className="block font-medium">
          Profile Image{" "}
        </label>

        {/* Hidden input */}
        <input
          type="file"
          accept="image/*"
          id="imageUpload"
          onChange={handleImage}
          className="hidden"
        />

        {/* Custom button */}
        <label
          htmlFor="imageUpload"
          className="inline-block cursor-pointer bg-gray-100 border border-dashed border-gray-400 px-4 py-2 rounded hover:bg-gray-200"
        >
          Choose Image
        </label>

        {/* Preview */}
        {form.image && (
          <div className="flex items-center gap-3 mt-2">
            <img
              src={form.image}
              alt="preview"
              className="h-16 w-16 rounded object-cover border"
            />
            <span className="text-sm text-gray-600">Image selected</span>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 border rounded"
        >
          Cancel
        </button>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          {initialData ? "Update" : "Add"}
        </button>
      </div>
    </form>
  );
}
