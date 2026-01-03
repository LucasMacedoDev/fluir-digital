import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createLead } from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  leads: router({
    create: publicProcedure
      .input(
        z.object({
          name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").max(255),
          whatsapp: z.string().min(10, "WhatsApp inválido").max(20),
          businessType: z.string().min(2, "Tipo de negócio inválido").max(255),
          email: z.string().email("Email inválido").optional(),
        })
      )
      .mutation(async ({ input }) => {
        const lead = await createLead({
          name: input.name,
          whatsapp: input.whatsapp,
          businessType: input.businessType,
          email: input.email || null,
          source: "landing_page",
          status: "new",
        });

        if (lead) {
          try {
            await notifyOwner({
              title: "🎯 Novo Lead Capturado!",
              content: `Nome: ${input.name}\nWhatsApp: ${input.whatsapp}\nNegócio: ${input.businessType}`,
            });
          } catch (error) {
            console.error("Failed to notify owner:", error);
          }
        }

        return {
          success: !!lead,
          message: lead
            ? "Lead capturado com sucesso! Entraremos em contato em breve."
            : "Erro ao capturar lead. Tente novamente.",
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
