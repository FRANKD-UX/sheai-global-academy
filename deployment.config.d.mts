export interface Deployment {siteUrl:string;basePath:string;indexing:"public"|"preview";robots:string}
export function deployment(env?:Record<string,string|undefined>):Deployment;
