import { useState } from 'react'

import { books } from '../../data/books'
import { people } from '../../data/people'

import TourismCarousel from '../../components/TourismCarousel/TourismCarousel'
import ShirtOrderModal from '../../components/ShirtOrderModal/ShirtOrderModal'
import DeliveryCarousel from '../../components/DeliveryCarousel/DeliveryCarousel'
import RegistrationModal from '../../components/RegistrationModal/RegistrationModal'

import logo2027 from '../../assets/images/logos/logo-2027.webp'
import kit from '../../assets/images/outros/kit.webp'
import camisa from '../../assets/images/outros/camisa.webp'
import certificado from '../../assets/images/outros/certificado.webp'

import './Home.css'


const peopleImages = import.meta.glob(
  '../../assets/images/professores/*',
  {
    eager: true,
    import: 'default',
  },
) as Record<string, string>

function Home() {

  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false)
  const [isShirtOrderOpen, setIsShirtOrderOpen] = useState(false)

  return (
    <main>
      <section className="hero-evento">
        <div className="hero-grid">
          <div className="hero-logo-col">
            <img
              src={logo2027}
              alt="Logo EDUMATEC'S 2027"
            />
          </div>

          <div className="hero-text-col">
            <h1>EDUMATEC'S 2027</h1>

            <p>
              Mais do que um Encontro, o <strong>EDUMATEC's</strong> é um
              convite para expandir seus horizontes, desafiar sua mente e
              conectar-se com outros apaixonados por Educação, Matemática e
              Tecnologias em seus mais diversos contextos formativos. Em sua
              2ª edição, o evento fomenta o compartilhar de saberes científicos
              e pedagógicos que emergem do ensino, da pesquisa e pela extensão.
              Aproveite cada momento, construa aprendizagens e deixe-se
              inspirar pela infinita beleza dessas Ciências!
            </p>

            <div className="badge-tema">
              Tema: Ensino, Pesquisa e Extensão na formação
            </div>
          </div>
        </div>
      </section>
      <section className="home-section">
        <div className="flex-container">
          <div className="imagem">
            <img
              src={kit}
              alt="Kit EDUMATEC'S"
              className="kit-img"
            />
          </div>

          <div className="texto">
            <h2>Faça já sua inscrição!</h2>

            <p>
              Participe desse grande evento que articula Educação, Matemática e
              Tecnologias. Inscreva-se agora e garanta seu{' '}
              <strong>Kit Exclusivo EDUMATEC'S</strong>.
            </p>

            <button
              type="button"
              className="btn"
              onClick={() => setIsRegistrationOpen(true)}
            >
              Garantir Minha Vaga
            </button>
          </div>
        </div>
      </section>
      <section className="home-section">
        <div className="flex-container">
          <div className="imagem">
            <img
              src={camisa}
              alt="Camisa EDUMATEC'S"
              className="camisa-img"
            />
          </div>

          <div className="texto">
            <h2>Vista essa Ideia!</h2>

            <p>
              Garanta sua camisa oficial do evento e mostre que você faz parte dessa
              imersão! Design exclusivo em{' '}
              <strong>preto com detalhes dourados.</strong>
            </p>

            <button
              type="button"
              className="btn"
              onClick={() => setIsShirtOrderOpen(true)}
            >
              Pedir Minha Camisa
            </button>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="flex-container">
          <div className="texto submissao-trabalhos">
            <h2>Submissão de Trabalhos</h2>

            <p>
              Estão abertas as submissões de trabalhos para o EDUMATEC'S 2027.
              Consulte o edital e confira os modelos oficiais antes de enviar seu
              trabalho.
            </p>

            <div className="cronograma-submissao">
              <h3>Cronograma</h3>

              <p>
                <strong>Reabertura das submissões:</strong>{' '}
                07/12/2026 a 15/02/2027
              </p>

              <p>
                <strong>Encerramento das submissões:</strong>{' '}
                15/02/2027
              </p>

              <p>
                <strong>Avaliação das produções:</strong>{' '}
                08/02/2027 a 20/02/2027
              </p>

              <p>
                <strong>Reavaliação das produções:</strong>{' '}
                20/02/2027 a 25/02/2027
              </p>

              <p>
                <strong>Divulgação dos trabalhos aprovados:</strong>{' '}
                28/02/2027
              </p>

              <div className="observacao-cronograma">
                <p>
                  <strong>Observação:</strong> A avaliação das produções
                  ocorrerá concomitantemente ao período final de
                  submissões, entre 08 e 15 de fevereiro de 2027.
                </p>
              </div>
            </div>

            <div className="submissao-botoes">
              <a
                href="/edumatecsifpicapir2026/documentos/edumatecs-2026-chamada-para-submissao-de-trabalhos.docx"
                download
                className="btn"
              >
                Baixar Edital
              </a>

              <a
                href="/edumatecsifpicapir2026/documentos/edumatecs-2026-modelo-resumo-expandido.docx"
                download
                className="btn"
              >
                Modelo de Resumo Expandido
              </a>

              <a
                href="/edumatecsifpicapir2026/documentos/edumatecs-2026-template-artigo-completo-edumatecs.docx"
                download
                className="btn"
              >
                Template de Artigo Completo
              </a>

              <a
                href="/edumatecsifpicapir2026/template-comunicacao-oral-2026.pptx"
                download
                className="btn"
              >
                Baixar template oficial<br />
                (Para a apresentação oral)
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="flex-container">
          <div className="imagem">
            <img
              src={certificado}
              alt="Certificado EDUMATEC'S"
              className="certificado-img"
            />
          </div>

          <div className="texto">
            <h2>Certificados Disponíveis!</h2>

            <p>
              Todos os certificados de participação, apresentação de trabalhos,
              minicursos e oficinas já estão liberados.
            </p>

            <a
              href="https://drive.google.com/drive/u/0/folders/1nRItqy93xkiOcozG0CvEKenvFgS0EQYF"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              Certificados 2025
            </a>
          </div>
        </div>
      </section>

      <section id="secao-lancamento-livros" className="home-section lancamento-livros">
        <h2>Lançamento de Livros</h2>

        {books.map((book) => {
          const author = people.find(
            (person) => person.id === book.authorId,
          )

          const authorImage = author
            ? peopleImages[`../../assets/images/professores/${author.image}`]
            : undefined

          return (
            <article className="livro-card" key={book.id}>
              <div className="livro-lateral livro-lateral-capa">
                <img
                  src={book.cover}
                  alt={`Capa do livro ${book.title}`}
                  className="livro-capa"
                />

                <a
                  href={book.purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  Comprar na Amazon
                </a>
              </div>

              <div className="livro-conteudo">
                <h3>{book.title}</h3>
                <h4>{book.subtitle}</h4>

                <p className="livro-sinopse">
                  {book.synopsis}
                </p>
              </div>

              <div className="livro-lateral livro-lateral-qrcode">
                <img
                  src={book.qrCode}
                  alt={`QR Code para acessar ${book.title}`}
                />
                <span>Acesse pelo QR Code</span>
              </div>

              <div className="autora-apresentacao">
                {author ? (
                  <>
                    {authorImage && (
                      <img
                        src={authorImage}
                        alt={author.name}
                        className="autora-foto"
                      />
                    )}

                    <div className="autora-biografia">
                      <h3>
                        {author.academicTitle
                          ? `${author.academicTitle} ${author.name}`
                          : author.name}
                      </h3>

                      {author.curriculum && (
                        <div className="curriculo-box">
                          <strong>Currículo:</strong> {author.curriculum}
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <p>Informações sobre a autoria em breve.</p>
                )}
              </div>
            </article>
          )
        })}
      </section>

      <section id="secao-turismo">
        <h2>Guia Turístico de Piripiri!</h2>

        <p>
          Aproveite sua vinda e conheça nossos pontos turísticos.
        </p>

        <TourismCarousel />
      </section>
      <section id="secao-delivery">
        <h2>Chama no Delivery</h2>
        <p>
          Bateu aquela fome durante o evento? Confira as melhores opções de Piripiri!
        </p>

        <DeliveryCarousel />
      </section>
      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
      />
      <ShirtOrderModal
        isOpen={isShirtOrderOpen}
        onClose={() => setIsShirtOrderOpen(false)}
      />
    </main>
  )
}

export default Home