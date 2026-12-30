import { useState, useEffect } from 'react'

export function useServices() {
    const [services, setServices] = useState([])

    useEffect(() => {
        fetch(`http://${window.location.hostname}:3001/api/services`)
            .then((response) => response.json())
            .then((data) => setServices(data))
    }, [])

    return services
}