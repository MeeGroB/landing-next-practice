import Wrapper from "./wrapper";

export default function Footer() {
  return (
    <footer className=" bg-[#333] text-white text-center">
      <Wrapper>
        <p className="font-open-sans text-sm capitalize py-14">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Rem odio, animi et veniam libero asperiores expedita suscipit corporis aperiam facere ea cupiditate harum? Neque quibusdam assumenda sequi optio vel rem.</p>
        <p className="text-xs pb-10 capitalize">
          &copy; copyright {new Date().getFullYear()} all right reserved.
        </p>
      </Wrapper>
    </footer>
  )
}
