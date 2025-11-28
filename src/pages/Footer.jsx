import { ArrowUpRight, MoveRightIcon, MoveUpRight } from "lucide-react"


import ButtonIcon from "../components/Button/IconButton"
import IconTextButton from "../components/Button/IconTextButton"
import Button from "../components/Button/Button"


function Footer({ data }) {

    if (!data) return null


    return (
        <footer className="pt-20 bg-background ">
            <div className="pt-8 pb-4  border-t border-t-primary/15 ">

                <div className="flex flex-col items-center  justify-center mx-8 lg:mx-10 ">

                    <div className="w-24 md:w-28 mb-8">
                        <img src="muru.png" alt="" />
                    </div>

                    <div className="text-center mb-5">
                        <h1
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            viewport={{ once: true }}
                            className="text-xl lg:text-2xl">
                            Have an awesome idea?
                            <span
                                initial={{ opacity: 0, y: 8 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1 }}
                                viewport={{ once: true }}
                                className="block">
                                Let's bring it to the screen!
                            </span>
                        </h1>
                    </div>

                    <div
                        initial={{ opacity: 0, x: -7 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center mb-20 ">
                           
                        <IconTextButton icon2={<MoveRightIcon />} href="https://linktr.ee/mushawwirrd" lable={"Bring To Screen"} />
                    </div>

                    <div className="flex flex-row justify-center gap-5 lg:justify-start mb-4">

                        <ButtonIcon
                            href="https://www.linkedin.com/in/faaaizs/"
                            src="linkedin.svg"
                            target="_blank"
                            alt="Linked In"
                        />

                        <ButtonIcon
                            href="https://wa.me/628512109781"
                            src="social-whatsapp.svg"
                            target="_blank"
                            alt="Github"
                        />

                        <ButtonIcon
                            href="mailto:fsutdrazat@gmail.com"
                            src="email.svg"
                            target="_blank"
                            alt="Behance"
                        />

                    </div>

                    <div className="w-full text-center">
                        <p className="text-sm">{data.copy}</p>
                        {/* <p className="text-sm"> {data.message} Faiz</p> */}
                    </div>

                </div>
            </div>

        </footer>
    )
}

export default Footer