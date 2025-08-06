import * as React from "react"
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {Send} from "lucide-react";

function InputNewsletter() {
    return (
        <div
            className="relative flex rounded-full items-center justify-center w-full max-w-md mx-auto p-0 bg-[#111214] border border-white/20 focus-within:ring-1 focus-within:ring-ring pl-2 pr-0"
        >
            <Input
                placeholder="Enter Email"
                className="border-0 focus-visible:ring-0 shadow-none"
            />
            <Button className="bg-[#83CD20] hover:bg-[#83CD20]/80 rounded-full cursor-pointer px-5">
                {/*<Send className="text-white size-6" />*/}
                {" "}
            </Button>
        </div>
    )
}

export {InputNewsletter}
