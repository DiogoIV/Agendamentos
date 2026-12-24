import { useEffect, useState } from "react"

import { Pencil, TriangleAlert } from '../../assets/icons/index.js'

import { tituloMenu2, tituloMenu3, tituloMenuCampo, descMenu, btnMenu, estiloAviso } from '../../styles/Estilos.js'

import { validarEmail, validarNome, validarTel, ValidarDigitarSenha, validarSenha } from "../../validations/validations.js"

import { IMaskInput } from "react-imask"




function MeusDados() {

    /* Estilos */

    const estiloEditarDados = `flex flex-col gap-1 border p-4 rounded-lg`

    const LabelInput = `text-[var(--color-primary)] font-bold`

    const estiloInputs = `
        w-full
        py-2
        rounded-lg
        pl-4
        pr-4

        border border-gray-300
        bg-white
        text-gray-700
        placeholder:text-gray-400
        

        outline-none
        transition-all duration-200

        focus:border-violet-500
        focus:ring-2
        focus:ring-violet-500/20
        `;
    const estiloContainerInputs = `flex flex-col gap-2`

    /*Campo Dados*/

    const [editarDados, setEditarDados] = useState(false)

    const [usuario, setUsuario] = useState({
        nome: 'Diogo Rodrigues',
        email: 'diogorodrigues@gmail.com',
        telefone: '11945090212'
    })

    const [valorInput, setValorInput] = useState({
        inputNome: '',
        inputEmail: '',
        inputTel: ''
    })

    useEffect(() => {

        if (editarDados === true) {
            setValorInput(
                (
                    {
                        inputNome: usuario.nome,
                        inputEmail: usuario.email,
                        inputTel: usuario.telefone
                    }
                )
            )
        }

    }, [editarDados])



    const [mensagemErro, setMensagemErro] = useState({
        erroNome: null,
        erroEmail: null,
        erroTel: null
    })

    function handleEditarDados(e) {

        e.preventDefault()

        const valCampoNome = validarNome(valorInput.inputNome)
        const valCampoEmail = validarEmail(valorInput.inputEmail)
        const valCampoTel = validarTel(valorInput.inputTel)

        if (valCampoNome !== null || valCampoEmail != null || valCampoTel !== null) {

            return setMensagemErro(

                (el) => (

                    {
                        ...el,
                        erroNome: valCampoNome,
                        erroEmail: valCampoEmail,
                        erroTel: valCampoTel

                    }

                )

            )
        }

        setMensagemErro({
            erroNome: null,
            erroEmail: null,
            erroTel: null
        })

        setUsuario(
            {
                nome: valorInput.inputNome,
                email: valorInput.inputEmail,
                telefone: valorInput.inputTel
            }
        )

        setEditarDados(false)

    }

    /*Campo Senha*/

    const [editarSenha, setEditarSenha] = useState(false)

    const [valorInputSenha, setValorInputSenha] = useState({
        valorSenhaAtual: '',
        valorNovaSenha: '',
        valorConfirmarSenha: ''
    })

    console.log(valorInputSenha)

    const [mensagemErroSenha, setMensagemErroSenha] = useState({
        senhaAtual: null,
        senhas: {
            campoSenhas: null,
            campoConfirmarSenha: null,
            senhaDiferenca: null
        }
    })


    function validarSenhaAtual(senha) {

        if (senha.trim() === '') {
            return 'Campo obrigátorio'
        }

        return null
    }

    function handleEditarSenha(e) {
        e.preventDefault()

        const verificaoSenhas = {
            senhaAtual: validarSenhaAtual(valorInputSenha.valorSenhaAtual),
            senhas: validarSenha(valorInputSenha.valorNovaSenha, valorInputSenha.valorConfirmarSenha)
        }

        const todasSenhas = Object.values(verificaoSenhas)

        const validacaoSenhas = todasSenhas.some(el => el != null)

        if (validacaoSenhas) {
            return setMensagemErroSenha(verificaoSenhas)
        }

        setEditarSenha(false)
    }



    return (

        <section className="flex flex-col 
        gap-6  ">

            <h2 className={tituloMenu2}>Dados da conta</h2>

            {!editarDados ? (


                <div className="flex flex-col gap-4
                bg-white
                rounded
                p-4
                ">

                    <div className={estiloEditarDados}>

                        <h3 className={tituloMenuCampo}>Nome do Usuario</h3>
                        <p className={descMenu}>{usuario.nome}</p>

                    </div>

                    <div className={estiloEditarDados}>

                        <h3 className={tituloMenuCampo}>Email</h3>

                        <p className={descMenu}>{usuario.email}</p>

                    </div>

                    <div className={estiloEditarDados}>

                        <h3 className={tituloMenuCampo}>Telefone</h3>
                        <p className={descMenu}>{usuario.telefone}</p>

                    </div>

                    <button onClick={() => setEditarDados(true)} className={`${btnMenu} flex `}>
                        Editar dados <Pencil size={12} />
                    </button>
                </div>


            ) :
                (
                    <form className="flex flex-col gap-4
                  bg-white
                    rounded
                    p-6
                "
                        onSubmit={(e) => handleEditarDados(e)}
                    >

                        <div className={estiloContainerInputs}>

                            <label htmlFor="nome" className={`${LabelInput}
                            flex gap-1 items-center`} >
                                Nome
                            </label>

                            <input type="text" id="nome" autoComplete="name" className={estiloInputs} value={valorInput.inputNome}
                                onChange={(e) => setValorInput(
                                    (el) => (
                                        {
                                            ...el,
                                            inputNome: e.target.value
                                        }
                                    )
                                )} />

                            {mensagemErro.erroNome &&

                                <div className={estiloAviso}>
                                    <TriangleAlert size={19} />
                                    <span>
                                        {mensagemErro.erroNome}
                                    </span>
                                </div>
                            }

                        </div>

                        <div className={estiloContainerInputs}>

                            <label htmlFor="email" className={LabelInput}>Email</label>

                            <input type="email" id="email" autoComplete="email"
                                value={valorInput.inputEmail}
                                className={estiloInputs}
                                onChange={(e) => setValorInput(
                                    (el) => (
                                        {
                                            ...el,
                                            inputEmail: e.target.value
                                        }
                                    )

                                )} />


                            {mensagemErro.erroEmail &&

                                <div className={estiloAviso}>

                                    <TriangleAlert size={19} />

                                    <span>
                                        {mensagemErro.erroEmail}
                                    </span>

                                </div>
                            }

                        </div>

                        <div className={estiloContainerInputs}>

                            <label htmlFor="telefone" className={LabelInput}>Telefone</label>

                            <IMaskInput type="tel" id="telefone" autoComplete="tel"
                                className={estiloInputs}
                                value={valorInput.inputTel}
                                mask='(00) 00000-0000'
                                lazy={false}
                                unmask={true}
                                onAccept={(e) => setValorInput(
                                    (el) => (
                                        {
                                            ...el,
                                            inputTel: e
                                        }
                                    )

                                )}
                            />

                            {mensagemErro.erroTel &&

                                <div className={estiloAviso}>

                                    <TriangleAlert size={19} />

                                    <span>
                                        {mensagemErro.erroTel}
                                    </span>

                                </div>
                            }

                        </div>

                        <div className="flex gap-4 justify-end">

                            <button onClick={() => {
                                setEditarDados(false); setMensagemErro({
                                    erroNome: null,
                                    erroEmail: null,
                                    erroTel: null
                                });
                                setValorInput({
                                    inputNome: null,
                                    inputEmail: null,
                                    inputTel: null
                                })

                            }} className={btnMenu} type="button">Cancelar</button>

                            <button className={` font-semibold p-2 bg-[var(--color-primary)] text-white rounded-lg w-[130px] hover:bg-violet-600  transition   `
                            }>Salvar</button>

                        </div>

                    </form>
                )
            }





            {/*Campo Senha*/}

            <h3 className={`${tituloMenu3} mt-5`}>Alterar senha</h3>
            {!editarSenha ? (

                <div className="">



                    <div className="flex flex-col gap-4
                    bg-white
                    rounded
                    p-4
                    ">
                        <div className={estiloEditarDados}>

                            <h4 className={tituloMenuCampo}>Senha</h4>
                            <p className={descMenu}>********</p>

                        </div>

                        <button onClick={() => setEditarSenha(true)} className={`${btnMenu} flex `}>
                            Alterar senha <Pencil size={12} />
                        </button>

                    </div>


                </div>

            ) :

                (

                    <form className="flex flex-col gap-4
                  bg-white
                    rounded
                    p-6" onSubmit={(e) => handleEditarSenha(e)}>


                        <div className={estiloContainerInputs}>

                            <label htmlFor="senhaatual" className={LabelInput}>Senha atual</label>

                            <input type="password" id="senhaatual" autoComplete="current-password" className={estiloInputs}
                                onChange={(e) => setValorInputSenha(
                                    (val) => (
                                        {
                                            ...val,
                                            valorSenhaAtual: e.target.value
                                        }
                                    )
                                )} />

                        </div>

                        {mensagemErroSenha.senhaAtual && (
                            <div className={estiloAviso}>
                                <TriangleAlert size={19} />
                                <span>
                                    {mensagemErroSenha.senhaAtual}
                                </span>
                            </div>
                        )}

                        <div className={estiloContainerInputs}>

                            <label htmlFor="novasenha" className={LabelInput}> Nova senha</label>

                            <input type="password" id="novasenha" autoComplete="new-password" className={estiloInputs}
                                onChange={(e) => setValorInputSenha(
                                    (val) => (
                                        {
                                            ...val,
                                            valorNovaSenha: e.target.value
                                        }
                                    )
                                )} />

                        </div>

                        {mensagemErroSenha.senhas.campoSenhas && (
                            <div className={estiloAviso}>
                                <TriangleAlert size={19} />
                                <span>
                                    {mensagemErroSenha.senhaAtual}
                                </span>
                            </div>
                        )}

                        <div className={estiloContainerInputs}>

                            <label htmlFor="confirmarsenha" className={LabelInput}>Confirmar nova senha</label>

                            <input type="password" id="confirmarsenha" autoComplete="new-password" className={estiloInputs}
                                onChange={(e) => setValorInputSenha(
                                    (val) => (
                                        {
                                            ...val,
                                            valorConfirmarSenha: e.target.value
                                        }
                                    )
                                )} />

                        </div>


                        {mensagemErroSenha.senhas.campoConfirmarSenha && (
                            <div className={estiloAviso}>
                                <TriangleAlert size={19} />
                                <span>
                                    {mensagemErroSenha.senhas.campoConfirmarSenha}
                                </span>
                            </div>
                        )}

                        {mensagemErroSenha.senhas.senhaDiferenca && (
                            <div className={estiloAviso}>
                                <TriangleAlert size={19} />
                                <span>
                                    {mensagemErroSenha.senhas.senhaDiferenca}
                                </span>
                            </div>
                        )}

                        <div className="flex gap-4 justify-end">

                            <button onClick={() => setEditarSenha(false)} className={btnMenu} type="button" >Cancelar</button>

                            <button className={` font-semibold p-2 bg-[var(--color-primary)] text-white rounded-lg w-[130px] hover:bg-violet-600  transition   `
                            }>Salvar</button>

                        </div>



                    </form>
                )

            }

        </section>
    )
}

export default MeusDados