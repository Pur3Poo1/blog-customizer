import { defaultArticleState, type ArticleStateType } from '@/constants/articleProps.ts';
import { clsx } from 'clsx';
import { useState } from 'react';

import { ArticleParamsForm } from '@components/article-params-form';

import { Article } from '../article/Article';

import type { CSSProperties } from 'react';

import styles from './app.module.scss';

export const App = (): React.JSX.Element => {
  const [appliedArticleState, setAppliedArticleState] =
    useState<ArticleStateType>(defaultArticleState);

  const handleApply = (state: ArticleStateType): void => {
    setAppliedArticleState(state);
  };

  const handleReset = (): void => {
    setAppliedArticleState(defaultArticleState);
  };
  return (
    <main
      className={clsx(styles.main)}
      style={
        {
          '--font-family': appliedArticleState.fontFamilyOption.value,
          '--font-size': appliedArticleState.fontSizeOption.value,
          '--font-color': appliedArticleState.fontColor.value,
          '--container-width': appliedArticleState.contentWidth.value,
          '--bg-color': appliedArticleState.backgroundColor.value,
        } as CSSProperties
      }
    >
      <ArticleParamsForm onApply={handleApply} onReset={handleReset} />
      <Article />
    </main>
  );
};
