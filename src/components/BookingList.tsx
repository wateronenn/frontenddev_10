'use client'

import { removeBooking } from "@/redux/features/bookSlice"
import { AppDispatch,useAppSelector } from "@/redux/store"
import { useDispatch } from "react-redux"

export default function ReservationCart() {
   const bookingitems = useAppSelector(
        (state) => state.bookSlice.bookItems
    )
    const dispatch = useDispatch<AppDispatch>();
    if (!bookingitems) {
        return (
            <div className="mt-[80px] flex justify-center">
                <div className="bg-white px-10 py-6 rounded-xl shadow-lg text-black text-lg">
                    No booking
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col items-center mt-[80px] gap-6">
            {
                bookingitems.map((bookingItem) => (
                    <div
                        key={bookingItem.venue}
                        className="bg-white w-[50%] rounded-xl shadow-lg px-10 py-6 text-black"
                    >
                        <div className="text-xl font-bold">
                            {bookingItem.venue}
                        </div>
                        <div className="text-sm">
                            Name: {bookingItem.nameLastname}
                        </div>
                        <div className="text-sm">
                            Contact: {bookingItem.tel}
                        </div>
                        <div className="text-sm">
                            on {bookingItem.bookDate}
                        </div>
                        <button className="rounded-md hover:bg-red-700 px-3 py-1 text-white shadow-sm bg-red-500" onClick={() => dispatch(removeBooking(bookingItem))}>
                            Remove Booking
                        </button>
                    </div>
                ))
            }
        </div>
    )
}