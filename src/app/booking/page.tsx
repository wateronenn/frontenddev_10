'use client'
import LocationDateReserver from "@/components/DateReserve"
import { TextField } from "@mui/material"
import UserProfile from "./@userprofile/page"
import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/authOptions"
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import dayjs,{ Dayjs } from "dayjs"
import { useDispatch } from "react-redux"
import { AppDispatch } from "@/redux/store"
import { BookingItem } from "../../../interface"
import { addBooking } from "@/redux/features/bookSlice"
export default  function Booking(){
 
    const urlParams = useSearchParams()
    const dispatch = useDispatch<AppDispatch>()

    const [pickDate, setPickDate] = useState<Dayjs | null>(null)
    const [pickVenue, setPickVenue] = useState<string>("")  

    const [name, setName] = useState("")
    const [contact, setContact] = useState("")
    const makeBooking = () => {
        if (pickVenue && pickDate && name && contact) {
            const item: BookingItem = {
                nameLastname: name,
                tel: contact,
                venue: pickVenue,
                bookDate: dayjs(pickDate).format("YYYY-MM-DD"),
            }

            dispatch(addBooking(item))

            console.log("Name:", name)
            console.log("Contact:", contact)
        }
    }
    
    return(
        <main className="w-full min-h-screen flex flex-col items-center justify-center text-black">
            <div className="flex text-4xl font-semibold text-center text-white !mb-8">
                     Bookings {pickVenue} for your event!
            </div>
            <div className="bg-white w-[50%] h-[500px] rounded-xl shadow-lg space-y-6 mt-[80px] px-16 py-16">
                <div className="flex gap-6 !p-8">
                    <TextField
                        name="Name-Lastname"
                        label="Name-Lastname"
                        variant="standard"
                        fullWidth
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <TextField
                        name="Contact-Number"
                        label="Contact-Number"
                        variant="standard"
                        fullWidth
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                    />
                </div>

                <div className="flex flex-col space-y-2 !p-8">
                    <div className="font-medium text-align-center !mb-4">Booking Date and Location</div>
                    <LocationDateReserver onDateChange={(value:Dayjs)=>{setPickDate(value)
                        }} onVenueChange={(value:string) => {setPickVenue(value)
                    }}/>
                </div>
                <div className="flex justify-center">
                    <button type="submit" name="Book Venue"className="flex rounded-lg bg-sky-600 
                    hover:bg-indigo-500 cursor-pointer hover:scale-105 !px-6 !py-2 text-white 
                    shadow-md transition items-center justify-center" onClick={makeBooking}>
                        Book Venue
                    </button>
                </div>
                

            </div>

        </main>
    )
}