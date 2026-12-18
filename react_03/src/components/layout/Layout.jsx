import TheHeader from "../header/TheHeader"
import Section1 from "../Section1/Section1"

const Layout = () => {
  return (
    <div className="h-screen grid grid-rows-[0.6fr_3.5fr_3fr] gap-5 px-3 py-3">
        <TheHeader/>
        <Section1/>
        <section className="bg-amber-300 rounded-2xl flex items-center justify-center">
            <h1>bottom section</h1>
        </section>

    </div>
  )
}

export default Layout