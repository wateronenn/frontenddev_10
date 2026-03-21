'use client'
import { useState } from "react"
import { DatePicker } from "@mui/x-date-pickers"
import { LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { Select, MenuItem } from "@mui/material"
import { Dayjs } from "dayjs"

export default function LocationDateReserver({onDateChange, onVenueChange}:
    {onDateChange:Function, onVenueChange:Function}) {

    const [reserveDate, setReserveDate] = useState<Dayjs | null>(null)
    const [venue, setVenue] = useState<string>("")
    return (
        <div className="bg-slate-100 rounded-lg flex items-center gap-4 p-4 m-16">

            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker className="bg-white"
                value = {reserveDate}
                onChange={(newvalue) => {
                    setReserveDate(newvalue)
                    onDateChange(newvalue)
                }}
                />
            </LocalizationProvider>

            <Select
                variant="outlined"
                name="location"
                id="location"
                className="w-[200px]"
                defaultValue=""
                value={venue}
                onChange={(e) => {
                    setVenue(e.target.value)
                    onVenueChange(e.target.value)
                }}
            >
                <MenuItem value="" disabled>Select Location</MenuItem>
                <MenuItem value="Spark">Spark Space</MenuItem>
                <MenuItem value="GrandTable">The Grand Table</MenuItem>
                <MenuItem value="Bloom"> The Bloom Pavilion</MenuItem>
            </Select>

        </div>
    )
}