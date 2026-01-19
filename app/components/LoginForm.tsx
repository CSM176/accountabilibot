'use client'

import { useRouter } from "next/navigation"
import { FormEvent, useState } from "react"

export const LoginForm = () => {
    const [ username, setUsername ] = useState("Enter username here.")
    const router = useRouter()
    const handleLogin = ((event: FormEvent) => {
        event.preventDefault()
        router.push(`/dashboard/${username}`)
    })
    return (
        <form onSubmit={handleLogin}>
            <input type="text" value={username} onChange={(event) => {setUsername(event.target.value)}}></input>
            <button type="submit">Submit</button>
        </form>
    )
}
