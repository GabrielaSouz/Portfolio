import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Política de Privacidade | Gabi de Souza",
  description: "Política de privacidade do portfolio de Gabi de Souza, em conformidade com a LGPD.",
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#FAF9F8] px-6 py-16 md:px-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-3xl font-semibold tracking-tight text-[#25232A] md:text-4xl">
          Política de Privacidade
        </h1>
        <p className="mb-8 text-sm text-[#716C76]">
          Última atualização: {new Date().toLocaleDateString('pt-BR')}
        </p>

        <div className="space-y-8 text-sm leading-relaxed text-[#25232A]">
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">1. Introdução</h2>
            <p className="text-[#716C76]">
              Esta Política de Privacidade descreve como Gabi de Souza ("nós", "nosso" ou "a empresa") 
              coleta, usa, protege e compartilha suas informações pessoais em conformidade com a Lei Geral 
              de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018).
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">2. Informações que Coletamos</h2>
            <div className="space-y-3 text-[#716C76]">
              <div>
                <h3 className="mb-1 font-medium text-[#25232A]">2.1. Informações Fornecidas Voluntariamente</h3>
                <p>Coletamos informações que você nos fornece diretamente, como:</p>
                <ul className="ml-4 mt-2 list-disc space-y-1">
                  <li>Nome completo</li>
                  <li>Endereço de e-mail</li>
                  <li>Número de telefone/WhatsApp</li>
                  <li>Mensagem enviada através do formulário de contato</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-1 font-medium text-[#25232A]">2.2. Informações Coletadas Automaticamente</h3>
                <p>Podemos coletar automaticamente certas informações, como:</p>
                <ul className="ml-4 mt-2 list-disc space-y-1">
                  <li>Endereço IP</li>
                  <li>Tipo de navegador e versão</li>
                  <li>Sistema operacional</li>
                  <li>Páginas visitadas e tempo de navegação</li>
                  <li>Referenciador (site de origem)</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">3. Como Usamos Suas Informações</h2>
            <p className="text-[#716C76]">
              Utilizamos suas informações pessoais para os seguintes propósitos:
            </p>
            <ul className="ml-4 mt-2 list-disc space-y-1 text-[#716C76]">
              <li>Responder às suas solicitações e mensagens de contato</li>
              <li>Enviar informações sobre serviços e oportunidades profissionais</li>
              <li>Melhorar a qualidade e conteúdo do site</li>
              <li>Analisar tendências e comportamentos de navegação</li>
              <li>Cumprir obrigações legais e regulatórias</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">4. Base Legal para o Tratamento</h2>
            <p className="text-[#716C76]">
              O tratamento de seus dados pessoais é realizado com base nas seguintes hipóteses legais previstas na LGPD:
            </p>
            <ul className="ml-4 mt-2 list-disc space-y-1 text-[#716C76]">
              <li><strong>Consentimento:</strong> Quando você fornece suas informações através do formulário de contato</li>
              <li><strong>Legítimo Interesse:</strong> Para fins de análise de dados e melhoria do site</li>
              <li><strong>Cumprimento de Obrigação Legal:</strong> Quando necessário para atender a requisitos legais</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">5. Compartilhamento de Informações</h2>
            <p className="text-[#716C76]">
              Não vendemos, alugamos ou comercializamos suas informações pessoais. Podemos compartilhar suas 
              informações apenas nas seguintes circunstâncias:
            </p>
            <ul className="ml-4 mt-2 list-disc space-y-1 text-[#716C76]">
              <li>Com prestadores de serviços que nos ajudam a operar o site (como serviços de e-mail)</li>
              <li>Quando exigido por lei, ordem judicial ou autoridade competente</li>
              <li>Para proteger nossos direitos, propriedade ou segurança</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">6. Cookies</h2>
            <p className="text-[#716C76]">
              Utilizamos cookies e tecnologias similares para melhorar sua experiência de navegação. Você pode 
              configurar seu navegador para recusar cookies, embora isso possa afetar a funcionalidade do site. 
              Para mais informações, consulte nossa política de cookies no banner de consentimento.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">7. Seus Direitos (LGPD)</h2>
            <p className="text-[#716C76]">
              A LGPD garante a você os seguintes direitos em relação aos seus dados pessoais:
            </p>
            <ul className="ml-4 mt-2 list-disc space-y-1 text-[#716C76]">
              <li><strong>Confirmação e Acesso:</strong> Saber se seus dados são tratados e acessá-los</li>
              <li><strong>Correção:</strong> Solicitar a correção de dados incompletos, inexatos ou desatualizados</li>
              <li><strong>Eliminação:</strong> Solicitar a exclusão de seus dados pessoais</li>
              <li><strong>Portabilidade:</strong> Solicitar a transferência de seus dados a outro fornecedor</li>
              <li><strong>Oposição:</strong> Opor-se ao tratamento de seus dados em determinadas situações</li>
              <li><strong>Revogação do Consentimento:</strong> Retirar seu consentimento a qualquer momento</li>
            </ul>
            <p className="mt-3 text-[#716C76]">
              Para exercer esses direitos, entre em contato através do e-mail: souza.gab@hotmail.com
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">8. Segurança dos Dados</h2>
            <p className="text-[#716C76]">
              Adotamos medidas técnicas e organizacionais adequadas para proteger suas informações pessoais contra 
              acesso não autorizado, destruição, perda, alteração ou divulgação. No entanto, nenhuma transmissão 
              pela internet é 100% segura, e não podemos garantir absoluta segurança.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">9. Retenção de Dados</h2>
            <p className="text-[#716C76]">
              Mantemos suas informações pessoais apenas pelo tempo necessário para cumprir os propósitos para os 
              quais foram coletadas, salvo quando houver obrigação legal ou regulatória de retenção mais longa.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">10. Menores de Idade</h2>
            <p className="text-[#716C76]">
              Nosso site não é direcionado a menores de 18 anos. Não coletamos conscientemente informações pessoais 
              de menores. Se tomarmos conhecimento de que coletamos dados de um menor, tomaremos as medidas 
              necessárias para remover essas informações.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">11. Alterações nesta Política</h2>
            <p className="text-[#716C76]">
              Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos você sobre alterações 
              significativas através do site ou por e-mail. Recomendamos que você revise esta política regularmente.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#8875B2]">12. Contato</h2>
            <p className="text-[#716C76]">
              Se você tiver dúvidas, preocupações ou solicitações relacionadas a esta Política de Privacidade ou 
              ao tratamento de seus dados pessoais, entre em contato:
            </p>
            <div className="mt-3 space-y-1 text-[#716C76]">
              <p><strong>E-mail:</strong> souza.gab@hotmail.com</p>
              <p><strong>WhatsApp:</strong> +55 (19) 99754-4434</p>
            </div>
          </section>
        </div>

        <div className="mt-12 border-t border-[#E5E0E9] pt-6">
          <p className="text-xs text-[#99939F]">
            Esta política está em conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD) - Lei nº 13.709/2018.
          </p>
        </div>
      </div>
    </div>
  )
}
