import React from "react";
import teachers from "../../data/teacher.js";

const Teacher = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          Profile Guru Produktif
        </h1>
        <div className="w-24 h-1 bg-orange-500 mt-2 rounded-full"></div>
      </div>

        {/* Grid 5 card */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white shadow hover:shadow-lg transition transform hover:-translate-y-1"
            >
              {/* Foto Guru */}
              <img
                src={teacher.image}
                alt={teacher.name}
                className="w-full h-48 object-cover"
              />

              {/* Nama Guru */}
              <div className="p-4 text-center">
                <h3 className="text-base font-semibold text-gray-800">
                  {teacher.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Teacher;
