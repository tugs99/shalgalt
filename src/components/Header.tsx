import Link from "next/link";

export default function Header() {
  return (
    <div className="w-full h-auto justify-center items-center ">
      <div className="w-[605] h-[90px] bg-white shadow-md flex justify-around items-center flex-row rounded-4xl">
        <h1 className="text-blue-600 text-2xl">Fake Store for exam</h1>
        <Link href="/products">
          <p className="hover:text-blue-600 duration-75 font-bold hover:scale-110">
            products{" "}
          </p>
        </Link>
        <Link href="/favorite">
          <p className="hover:text-blue-600 duration-75 font-bold hover:scale-110">
            favorite
          </p>
        </Link>
      </div>
    </div>
  );
}
