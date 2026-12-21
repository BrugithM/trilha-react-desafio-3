import { useNavigate  } from "react-router-dom";
import { MdEmail, MdLock, MdPerson } from 'react-icons/md'
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { api } from '../../services/api';

import { useForm } from "react-hook-form";

import { Container, Title, Column, TitleLogin, SubtitleLogin, DisclaimerText, LoginText, Row, Wrapper } from './styles';

const Cadastro = () => {
    const navigate = useNavigate()

    const { control, handleSubmit, formState: { errors } } = useForm({
        reValidateMode: 'onChange',
        mode: 'onChange',
    });

    const onSubmit = async (formData) => {
        try {
            const { data } = await api.get(`/users?email=${encodeURIComponent(formData.email)}`);

            if (data.length) {
                alert('Já existe uma conta cadastrada com este e-mail.');
                return;
            }

            await api.post('/users', {
                name: formData.nome,
                email: formData.email,
                senha: formData.senha,
            });

            navigate('/feed');
        } catch (e) {
            alert('Erro ao cadastrar, tente novamente.');
        }
    };

return(
    <>
    <Header/>
    <Container>
                <Column>
                    <Title>A plataforma para você aprender com experts, dominar as principais tecnologias e entrar mais rápido nas empresas mais desejadas.</Title>
                </Column>
                <Column>
                    <Wrapper>
                    <TitleLogin>Comece agora grátis</TitleLogin>
                    <SubtitleLogin>Crie sua conta e make the change._</SubtitleLogin>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Input placeholder="Nome completo" leftIcon={<MdPerson />} name="nome" control={control} rules={{ required: true }} />
                        {errors.nome && <span>Nome é obrigatório</span>}
                        <Input placeholder="E-mail" leftIcon={<MdEmail />} name="email" control={control} rules={{ required: true }} />
                        {errors.email && <span>E-mail é obrigatório</span>}
                        <Input type="password" placeholder="Senha" leftIcon={<MdLock />} name="senha" control={control} rules={{ required: true, minLength: 6 }} />
                        {errors.senha && <span>Senha é obrigatório</span>}
                        <Button title="Criar minha conta" variant="secondary" type="submit"/>
                    </form>
                    <Row>
                        <DisclaimerText>Ao clicar em "criar minha conta grátis", declaro que aceito as Políticas de Privacidade e os Termos de Uso da DIO.</DisclaimerText>
                        <LoginText>Já tenho uma conta. <span onClick={() => navigate('/login')}>Fazer login</span></LoginText>
                    </Row>
                    </Wrapper>
                </Column>
            </Container>
    </>
)
}

export { Cadastro };