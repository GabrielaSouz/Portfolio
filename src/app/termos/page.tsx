import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Termos de Uso | Gabi de Souza",
  description: "Termos de uso do portfolio de Gabi de Souza.",
}

export default function TermsOfUse() {
  return (
    <div className="min-h-screen bg-[#FAF9F8] px-6 py-16 md:px-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-3xl font-semibold tracking-tight text-[#25232A] md:text-4xl">
          Termos de Uso
        </h1>
        <p className="mb-8 text-sm text-[#716C76]">
          Última atualização: {new Date().toLocaleDateString('pt-BR')}
        </p>

        <div className="space-y-8 text-sm leading-relaxed text-[#25232A]">
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">1. Aceitação dos Termos</h2>
            <p className="text-[#716C76]">
              Ao acessar e usar o site de Gabi de Souza ("o Site"), você concorda em cumprir e ficar vinculado 
              aos seguintes Termos de Uso. Se você não concordar com estes termos, por favor, não utilize o Site.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">2. Uso do Site</h2>
            <div className="space-y-3 text-[#716C76]">
              <p>O Site destina-se a:</p>
              <ul className="ml-4 list-disc space-y-1">
                <li>Apresentar o portfólio profissional de Gabi de Souza</li>
                <li>Exibir projetos e trabalhos realizados</li>
                <li>Fornecer informações sobre serviços oferecidos</li>
                <li>Permitir o contato profissional através de formulário</li>
              </ul>
              <p className="mt-3">
                Você concorda em usar o Site apenas para fins legítimos e de acordo com estes Termos de Uso e 
                todas as leis e regulamentos aplicáveis.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">3. Propriedade Intelectual</h2>
            <p className="text-[#716C76]">
              Todo o conteúdo do Site, incluindo textos, imagens, gráficos, logotipos, design, código 
              e outros materiais, é protegido por direitos autorais e outras leis de propriedade intelectual. 
              Todo o conteúdo é de propriedade exclusiva de Gabi de Souza ou de seus respectivos proprietários.
            </p>
            <p className="mt-3 text-[#716C76]">
              Você não pode copiar, reproduzir, modificar, distribuir, exibir, executar, publicar, licenciar, 
              criar obras derivadas, transferir ou vender qualquer conteúdo do Site sem autorização prévia por escrito.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">4. Conteúdo do Usuário</h2>
            <p className="text-[#716C76]">
              Ao enviar informações através do formulário de contato, você garante que:
            </p>
            <ul className="ml-4 mt-2 list-disc space-y-1 text-[#716C76]">
              <li>Possui todos os direitos necessários sobre o conteúdo enviado</li>
              <li>O conteúdo não viola direitos de terceiros</li>
              <li>O conteúdo é verdadeiro, preciso e não enganoso</li>
              <li>O conteúdo não contém material ilegal, ofensivo ou inadequado</li>
            </ul>
            <p className="mt-3 text-[#716C76]">
              Ao enviar conteúdo, você concede a Gabi de Souza o direito não exclusivo de usar, reproduzir e 
              processar as informações para responder à sua solicitação.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">5. Limitação de Responsabilidade</h2>
            <p className="text-[#716C76]">
              O Site é fornecido "como está" e "conforme disponível", sem garantias de qualquer tipo, expressas 
              ou implícitas. Na máxima extensão permitida pela lei, Gabi de Souza não se responsabiliza por:
            </p>
            <ul className="ml-4 mt-2 list-disc space-y-1 text-[#716C76]">
              <li>Quaisquer danos diretos, indiretos, incidentais, especiais ou consequenciais</li>
              <li>Perda de dados, lucros ou oportunidades de negócio</li>
              <li>Interrupções ou erros no funcionamento do Site</li>
              <li>Vírus ou outros componentes maliciosos que possam afetar seu dispositivo</li>
              <li>Conteúdo de sites de terceiros acessados através de links no Site</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">6. Links para Sites de Terceiros</h2>
            <p className="text-[#716C76]">
              O Site pode conter links para sites de terceiros, como projetos, redes sociais e outros recursos. 
              Esses links são fornecidos apenas para sua conveniência e não implicam endosso ou afiliação. 
              Gabi de Souza não é responsável pelo conteúdo, políticas ou práticas de sites de terceiros.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">7. Privacidade</h2>
            <p className="text-[#716C76]">
              O uso de suas informações pessoais é regido pela nossa Política de Privacidade, que está em 
              conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD). Ao usar o Site, você concorda 
              com a coleta e uso de suas informações conforme descrito na Política de Privacidade.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">8. Uso de Cookies</h2>
            <p className="text-[#716C76]">
              O Site utiliza cookies para melhorar a experiência do usuário, analisar o tráfego e personalizar 
              o conteúdo. Você pode gerenciar suas preferências de cookies através do banner de consentimento 
              ou configurando seu navegador. A desativação de cookies pode afetar a funcionalidade do Site.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">9. Modificações do Site</h2>
            <p className="text-[#716C76]">
              Gabi de Souza reserva-se o direito de modificar, suspender ou descontinuar o Site ou qualquer 
              parte dele a qualquer momento, sem aviso prévio. Não seremos responsáveis por quaisquer 
              modificações ou suspensões do Site.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">10. Alterações nos Termos de Uso</h2>
            <p className="text-[#716C76]">
              Podemos atualizar estes Termos de Uso periodicamente. A versão mais atual estará sempre disponível 
              nesta página. O uso contínuo do Site após alterações constitui aceitação dos novos termos. 
              Recomendamos que você revise estes termos regularmente.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">11. Lei Aplicável e Jurisdição</h2>
            <p className="text-[#716C76]">
              Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil, especialmente o 
              Código Civil, o Código de Defesa do Consumidor e a Lei Geral de Proteção de Dados Pessoais (LGPD). 
              Quaisquer disputas serão resolvidas nos tribunais competentes do Brasil.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">12. Contato</h2>
            <p className="text-[#716C76]">
              Se você tiver dúvidas sobre estes Termos de Uso, entre em contato:
            </p>
            <div className="mt-3 space-y-1 text-[#716C76]">
              <p><strong>E-mail:</strong> souza.gab@hotmail.com</p>
              <p><strong>WhatsApp:</strong> +55 (19) 99754-4434</p>
            </div>
          </section>
        </div>

        <div className="mt-12 border-t border-[#E5E0E9] pt-6">
          <p className="text-xs text-[#99939F]">
            Estes termos estão em conformidade com a legislação brasileira, incluindo o Código Civil, 
            o Código de Defesa do Consumidor e a LGPD.
          </p>
        </div>
      </div>
    </div>
  )
}
