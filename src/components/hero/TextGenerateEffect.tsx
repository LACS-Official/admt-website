import { motion, useReducedMotion } from "framer-motion";

interface TextGenerateEffectProps {
  text: string;
  className?: string;
  tokenClassName?: string;
  delay?: number;
  stagger?: number;
}

/** 按空白与中文标点切分，兼顾中英文分词与标点跟随 */
function tokenize(text: string): string[] {
  return text.match(/[^\s，、。；：！？]+[，、。；：！？]?|\s+/g) ?? [text];
}

/**
 * 文字逐段模糊淡入（参考 Aceternity UI Text Generate Effect）。
 * 每段 inline-block 轻微上移 + 去模糊，尊重 prefers-reduced-motion。
 */
export default function TextGenerateEffect({
  text,
  className = "",
  tokenClassName = "",
  delay = 0,
  stagger = 0.045,
}: TextGenerateEffectProps) {
  const reduceMotion = useReducedMotion();
  const tokens = tokenize(text);

  return (
    <span className={className}>
      {tokens.map((token, index) =>
        /^\s+$/.test(token) ? (
          <span key={`${text}-space-${index}`}>{token}</span>
        ) : (
          <motion.span
            key={`${text}-${index}`}
            className={`inline-block will-change-transform ${tokenClassName}`}
            initial={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 10, filter: "blur(6px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 0.45,
                    delay: delay + index * stagger,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
          >
            {token}
          </motion.span>
        ),
      )}
    </span>
  );
}
