import { Reveal } from "@/components/motion/reveal";
import { TallyEmbed } from "@/components/ui/tally-embed";

/*
  Formulário trocado em 2026-11-24: era XxAJGL, virou jelVR6. Os campos
  vivem no painel do Tally; daqui só se controla a casca da seção.
*/
const FORM_ID = "jelVR6";

export function Formulario() {
  return (
    <section id="formulario" className="surface-wash-down">
      <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:py-10">
        <Reveal>
          <div className="mx-auto max-w-2xl">
            <h2 className="font-heading text-h2 text-center font-bold text-navy">
              Algo está segurando o ritmo da sua operação?
            </h2>
            <p className="text-lead mx-auto mt-5 max-w-[62ch] text-center font-light text-navy/70">
              Seus recebíveis podem se transformar em capital para sua empresa
              continuar avançando.
            </p>
            <p className="text-body mx-auto mt-4 max-w-[62ch] text-center font-light text-navy/70">
              Informe os dados da sua empresa e nossa equipe entrará em contato
              para entender sua necessidade.
            </p>

            <div className="mt-10">
              <TallyEmbed
                formId={FORM_ID}
                altura={763}
                titulo="Formulário de contato da Celer Capital"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
