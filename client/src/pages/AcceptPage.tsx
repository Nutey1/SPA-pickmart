import { useEffect } from "react"
import { useNavigate, useParams } from "react-router"
import { Container, Stack, Title } from "@mantine/core"
import { useAcceptRegister } from "@/features/auth"

const AcceptPage = () => {

    const { token } = useParams()
    const navigate = useNavigate()

    const acceptRegisterMutation = useAcceptRegister()

    useEffect(() => {
        if(!token) {
            navigate('/register')
            return 
        }
        acceptRegisterMutation.mutate({token})
    }, [])

    if(acceptRegisterMutation.isPending) return (
        <Container>
            <Stack mt={25}>
                <Title order={1}>Подтверждение аккаунта...</Title>
            </Stack>
        </Container>
    )
}

export default AcceptPage