"use client";

import { useEffect, useState } from "react";
import { Advocate } from "../models/advocate";
import './styles.css';

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [filteredAdvocates, setFilteredAdvocates] = useState<Advocate[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch("/api/advocates").then((response) => {
      response.json().then((jsonResponse) => {
        setAdvocates(jsonResponse.data);
        setFilteredAdvocates(jsonResponse.data);
      });
    });
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = e.currentTarget.value;
    setSearchTerm(newSearchTerm);

    const filteredAdvocates = advocates.filter((advocate) => {
      // TO DO (Val): Implement search filter options for years of experience (minimum years dropdown)
      // TO DO (Val): Implement a back-end DB query for this search rather than returning all data for a front-end filter
      //    Reasoning: We are relying on the user's resources to do the work now, which will not scale well
      //    (due to increased data transport costs from sending the full table and the heavy load which will ensue as the list of advocates grows)
      // Splitting the search into an array by whitespace allows us to support multiple terms
      //  Unlike concatenation, this also supports searches when terms are in a different order than that specified below
      const searchWords = newSearchTerm.split(/\s/);
      return searchWords.every(word => (
        advocate.firstName?.includes(word) ||
        advocate.lastName?.includes(word) ||
        advocate.city?.includes(word) ||
        advocate.degree?.includes(word) ||
        advocate.specialties?.some(spec => spec.includes(word)) ||
        advocate.yearsOfExperience?.toString().includes(word)
      ));
    });

    setFilteredAdvocates(filteredAdvocates);
  };

  const onReset = () => {
    setSearchTerm('');
    setFilteredAdvocates(advocates);
  };

  return (
    <main>
      <div className="pageHeader">
        <img src="Solace Logo (White).svg" className="headerText" alt="Solace"/>
        <h1 className="headerText">Advocates</h1>
      </div>
      <div style={{ margin: "24px" }}>
        <div className="shadow-lg rounded-md px-10 py-5 border">
          <p className="text-gray-700 font-medium text-xl">Search</p>
          <div>
            <span className="text-gray-700 mr-2"> Searching for:</span>
            <input className="rounded-md border border-black" value={searchTerm} onChange={onChange} />
            <br/>
            <button className="text-white bg-emerald-900 font-medium rounded-md my-3 px-3 py-1" onClick={onReset}>Reset</button>
          </div>
        </div>
        <table className="w-full shadow-xl p-10 mt-10 rounded-md overflow-hidden">
          <thead className="text-white bg-yellow-700 font-medium">
            <tr>
              <th className="rounded-tl-md font-medium">First Name</th>
              <th className="font-medium">Last Name</th>
              <th className="font-medium">City</th>
              <th className="font-medium">Degree</th>
              <th className="font-medium">Specialties</th>
              <th className="font-medium">Years of Experience</th>
              <th className="rounded-tr-md font-medium">Phone Number</th>
            </tr>
          </thead>
          <tbody>
            {filteredAdvocates.map((advocate) => {
              return (
                <tr key={`${advocate.firstName}-${advocate.lastName}-${advocate.phoneNumber}`}
                  className="border border-gray-300 rounded-md border-separate">
                  <td className="text-center border-l border-y">{advocate.firstName}</td>
                  <td className="text-center border-y">{advocate.lastName}</td>
                  <td className="text-center border-y">{advocate.city}</td>
                  <td className="text-center border-y">{advocate.degree}</td>
                  <td className="pl-10 py-10 border-y">
                    <div>
                    {advocate.specialties.sort().map((s) => (
                      <p key={s}>{s}</p>
                    ))}
                    </div>
                  </td>
                  <td className="text-center border-y">{advocate.yearsOfExperience}</td>
                  <td className="text-center border-r border-y">{advocate.phoneNumber}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
