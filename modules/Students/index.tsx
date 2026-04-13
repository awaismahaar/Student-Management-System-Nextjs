"use client";
import { Resolver, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { StudentForm, studentSchema } from "@/lib/schemas";
import toast from "react-hot-toast";

function StudentsModule() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, },
  } = useForm<StudentForm>({
    resolver: zodResolver(studentSchema) as Resolver<StudentForm>,
    mode: "onChange", // real-time validation
  });

  function onSubmit(data: StudentForm) {
    toast.success("Add Student Successfully!");
    console.log(data);
    reset();
  }
  return (
    <div className="flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-2xl rounded-2xl space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center">Student Form</h2>

        {/* Name */}
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            {...register("name")}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            {...register("email")}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* GPA */}
        <div>
          <label className="block mb-1 font-medium">GPA</label>
          <input
            type="number"
            step="0.1"
            {...register("gpa")}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          />
          {errors.gpa && (
            <p className="text-red-500 text-sm">{errors.gpa.message}</p>
          )}
        </div>

        {/* Year */}
        <div>
          <label className="block mb-1 font-medium">Year</label>
          <select
            {...register("year")}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Year</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
          {errors.year && (
            <p className="text-red-500 text-sm">{errors.year.message}</p>
          )}
        </div>

        {/* Major */}
        <div>
          <label className="block mb-1 font-medium">Major</label>
          <select
            {...register("major")}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Major</option>
            <option value="CS">Computer Science</option>
            <option value="SE">Software Engineering</option>
            <option value="IT">Information Technology</option>
          </select>
          {errors.major && (
            <p className="text-red-500 text-sm">{errors.major.message}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default StudentsModule;
