"use client";
import { useEffect } from "react";

export default function id({ params }: { params: { slug: string } }) {
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => console.log(data));
  });
  return <div>detail</div>;
}
